'use node'

import { v } from 'convex/values'
import Stripe from 'stripe'

import { action, internalAction } from './_generated/server'
import { internal } from './_generated/api'
import { Id } from './_generated/dataModel'

type Metadata = {
  userId: string
}

const API_VERSION = '2024-04-10'

export const createCustomer = internalAction({
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity()

    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: API_VERSION
    })

    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name,
      phone: user.phoneNumber,
      metadata: {
        userId: user.subject
      }
    })

    return customer.id
  }
})

export const startTrial = internalAction({
  args: { customerId: v.string() },
  handler: async (ctx, args) => {
    const stripe = new Stripe(process.env.STRIPE_KEY, {
      apiVersion: API_VERSION
    })

    const trialSubscription = await stripe.subscriptions.create({
      customer: args.customerId,
      items: [{ price: process.env.STRIPE_MONTHLY }],
      trial_period_days: 7,
      payment_settings: {
        save_default_payment_method: 'on_subscription'
      },
      trial_settings: {
        end_behavior: {
          missing_payment_method: 'pause'
        }
      }
    })

    return trialSubscription.id
  }
})

export const pay = action({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity()

    if (!user) {
      throw new Error('you must be logged in to purchase')
    }

    if (!user.emailVerified) {
      throw new Error('you must have a verified email to purchase')
    }

    const domain = process.env.NEXT_PUBLIC_VERCEL_URL ?? 'http://localhost:3000'
    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: API_VERSION
    })
    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: process.env.PRICE_ID!, quantity: 1 }],
      customer_email: user.email,
      metadata: {
        userId: user.subject
      },
      mode: 'subscription',
      success_url: `${domain}`,
      cancel_url: `${domain}`
    })

    return session.url!
  }
})

export const fulfill = internalAction({
  args: { signature: v.string(), payload: v.string() },
  handler: async (ctx, args) => {
    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: API_VERSION
    })

    const webhookSecret = process.env.STRIPE_WEBHOOKS_SECRET!
    try {
      const event = stripe.webhooks.constructEvent(
        args.payload,
        args.signature,
        webhookSecret
      )

      const completedEvent = event.data.object as Stripe.Checkout.Session & {
        metadata: Metadata
      }

      if (event.type === 'checkout.session.completed') {
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string
        )

        const userId = completedEvent.metadata.userId as Id<'users'>

        await ctx.runMutation(internal.users.updateSubscription, {
          userId,
          subscriptionId: subscription.id,
          endsOn: subscription.current_period_end * 1000
        })
      }

      if (event.type === 'invoice.payment_succeeded') {
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string
        )

        await ctx.runMutation(internal.users.updateSubscriptionBySubId, {
          subscriptionId: subscription.items.data[0]?.price.id,
          endsOn: subscription.current_period_end * 1000
        })
      }

      return { success: true }
    } catch (err) {
      console.error(err)
      return { success: false, error: (err as { message: string }).message }
    }
  }
})

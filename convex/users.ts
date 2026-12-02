import { ConvexError, v } from 'convex/values'
import {
  internalAction,
  internalMutation,
  internalQuery,
  query
} from './_generated/server'
import { internal } from './_generated/api'
import { authMutation, authQuery } from './util'

const FREE_CREDITS = 5

export const getUserI = internalQuery({
  args: { id: v.id('users') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  }
})

export const getUser = query({
  args: { id: v.id('users') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  }
})

export const getUserByTokenId = internalQuery({
  args: { tokenId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('users')
      .withIndex('by_tokenId', (q) => q.eq('tokenId', args.tokenId))
      .first()
  }
})

export const createOrUpdateUser = internalAction({
  args: {
    tokenId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    profileImageUrl: v.string()
  },
  handler: async (ctx, args) => {
    let user = await ctx.runQuery(internal.users.getUserByTokenId, {
      tokenId: args.tokenId
    })

    if (!user) {
      user = await ctx.runMutation(internal.users.createUser, {
        tokenId: args.tokenId,
        email: args.email,
        firstName: args.firstName,
        lastName: args.lastName,
        profileImageUrl: args.profileImageUrl
      })
    } else {
      await ctx.runMutation(internal.users.updateUser, {
        userId: user._id,
        tokenId: args.tokenId,
        email: args.email,
        firstName: args.firstName,
        lastName: args.lastName,
        profileImageUrl: args.profileImageUrl
      })
    }
    return user
  }
})

export const createUser = internalMutation({
  args: {
    tokenId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    profileImageUrl: v.string()
  },
  handler: async (ctx, args) => {
    await ctx.db.insert('users', {
      credits: FREE_CREDITS,
      isAdmin: false,
      email: args.email,
      tokenId: args.tokenId,
      profileImageUrl: args.profileImageUrl,
      firstName: args.firstName,
      lastName: args.lastName
    })
  }
})

export const updateUser = internalMutation({
  args: {
    userId: v.id('users'),
    tokenId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    profileImageUrl: v.string()
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId)

    if (!user) {
      throw new ConvexError(`user with id:${args.userId} not found`)
    }

    await ctx.db.patch(user._id, args)
  }
})

export const updateSubscription = internalMutation({
  args: {
    subscriptionId: v.string(),
    userId: v.id('users'),
    endsOn: v.number()
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId)

    if (!user) {
      throw new Error('no user found with that user id')
    }

    await ctx.db.patch(user._id, {
      subscriptionId: args.subscriptionId,
      endsOn: args.endsOn
    })
  }
})

export const updateSubscriptionBySubId = internalMutation({
  args: { subscriptionId: v.string(), endsOn: v.number() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_subscriptionId', (q) =>
        q.eq('subscriptionId', args.subscriptionId)
      )
      .first()

    if (!user) {
      throw new Error('no user found with that user id')
    }

    await ctx.db.patch(user._id, {
      endsOn: args.endsOn
    })
  }
})

export const getMyUser = authQuery({
  args: {},
  async handler(ctx, args) {
    return ctx.user
  }
})

export const updateMyUser = authMutation({
  args: { name: v.string() },
  async handler(ctx, args) {
    await ctx.db.patch(ctx.user._id, {
      name: args.name
    })
  }
})

import { zodToConvex, zodToConvexFields } from 'convex-helpers/server/zod'
import { Table } from 'convex-helpers/server'
import { z } from 'zod'
import { Doc } from '../_generated/dataModel'

export const users = {
  tokenId: z.string(),
  email: z.string(),
  phone: z.string().optional(),
  profileImageUrl: z.string().optional(),
  isAdmin: z.boolean(),
  subscriptionId: z.string().optional(),
  endsOn: z.number().optional(),
  credits: z.number(),
  isPremium: z.boolean().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  fullName: z.string().optional()
}
export const zUsers = z.object(users)

export const Users = Table('users', zodToConvexFields(users))
export type UserDoc = Doc<'users'>

export const zClerkCreateUserFields = zUsers.pick({
  email: true,
  firstName: true,
  lastName: true,
  phone: true,
  tokenId: true
})

export const clerkCreateUserFields = zodToConvex(zClerkCreateUserFields)

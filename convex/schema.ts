import { defineSchema } from 'convex/server'
import { Users } from './validators/users'
import { Organizations } from './validators/organizations'
import { AIProviders } from './validators/aiProviders'
import { Assistants } from './validators/assistants'

export default defineSchema({
  users: Users.table
    .index('by_tokenId', ['tokenId'])
    .index('by_subscriptionId', ['subscriptionId']),
  organizations: Organizations.table.index('by_ownerId', ['ownerId']),
  aiProviders: AIProviders.table.index('by_organizationId', ['organizationId']),
  assistants: Assistants.table.index('by_aiProviderId', ['aiProviderId'])
})

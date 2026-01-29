import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  // Users table - synced from Clerk
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_clerk_id', ['clerkId'])
    .index('by_email', ['email']),

  // User preferences
  userPreferences: defineTable({
    userId: v.id('users'),
    theme: v.union(v.literal('light'), v.literal('dark'), v.literal('system')),
    region: v.union(v.literal('US'), v.literal('IN'), v.literal('UK'), v.literal('EU')),
    defaultCurrency: v.string(),
    updatedAt: v.number(),
  }).index('by_user_id', ['userId']),

  // Saved calculations for authenticated users
  savedCalculations: defineTable({
    userId: v.id('users'),
    calculatorType: v.string(),
    name: v.string(),
    inputs: v.any(),
    results: v.any(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_user_id', ['userId'])
    .index('by_user_and_type', ['userId', 'calculatorType'])
    .index('by_user_and_created', ['userId', 'createdAt']),

  // Anonymous calculations (with session ID)
  anonymousCalculations: defineTable({
    sessionId: v.string(),
    calculatorType: v.string(),
    name: v.string(),
    inputs: v.any(),
    results: v.any(),
    expiresAt: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_session_id', ['sessionId'])
    .index('by_session_and_type', ['sessionId', 'calculatorType'])
    .index('by_expires_at', ['expiresAt']),
})

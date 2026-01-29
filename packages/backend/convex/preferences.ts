import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const get = query({
  args: { userId: v.id('users') },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('userPreferences')
      .withIndex('by_user_id', (q) => q.eq('userId', args.userId))
      .first()
  },
})

export const upsert = mutation({
  args: {
    userId: v.id('users'),
    theme: v.optional(v.union(v.literal('light'), v.literal('dark'), v.literal('system'))),
    region: v.optional(v.union(v.literal('US'), v.literal('IN'), v.literal('UK'), v.literal('EU'))),
    defaultCurrency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('userPreferences')
      .withIndex('by_user_id', (q) => q.eq('userId', args.userId))
      .first()

    const now = Date.now()

    if (existing) {
      const updates: Record<string, unknown> = { updatedAt: now }
      if (args.theme !== undefined) updates.theme = args.theme
      if (args.region !== undefined) updates.region = args.region
      if (args.defaultCurrency !== undefined) updates.defaultCurrency = args.defaultCurrency

      await ctx.db.patch(existing._id, updates)
      return existing._id
    }

    return await ctx.db.insert('userPreferences', {
      userId: args.userId,
      theme: args.theme ?? 'system',
      region: args.region ?? 'US',
      defaultCurrency: args.defaultCurrency ?? 'USD',
      updatedAt: now,
    })
  },
})

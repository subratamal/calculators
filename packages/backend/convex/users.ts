import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const getByClerkId = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('users')
      .withIndex('by_clerk_id', (q) => q.eq('clerkId', args.clerkId))
      .first()
  },
})

export const getById = query({
  args: { userId: v.id('users') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId)
  },
})

export const createOrUpdate = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query('users')
      .withIndex('by_clerk_id', (q) => q.eq('clerkId', args.clerkId))
      .first()

    const now = Date.now()

    if (existingUser) {
      await ctx.db.patch(existingUser._id, {
        email: args.email,
        name: args.name,
        imageUrl: args.imageUrl,
        updatedAt: now,
      })
      return existingUser._id
    }

    return await ctx.db.insert('users', {
      clerkId: args.clerkId,
      email: args.email,
      name: args.name,
      imageUrl: args.imageUrl,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const deleteUser = mutation({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_clerk_id', (q) => q.eq('clerkId', args.clerkId))
      .first()

    if (user) {
      // Delete user preferences
      const preferences = await ctx.db
        .query('userPreferences')
        .withIndex('by_user_id', (q) => q.eq('userId', user._id))
        .first()
      if (preferences) {
        await ctx.db.delete(preferences._id)
      }

      // Delete saved calculations
      const calculations = await ctx.db
        .query('savedCalculations')
        .withIndex('by_user_id', (q) => q.eq('userId', user._id))
        .collect()
      for (const calc of calculations) {
        await ctx.db.delete(calc._id)
      }

      // Delete user
      await ctx.db.delete(user._id)
    }
  },
})

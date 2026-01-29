import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const list = query({
  args: {
    userId: v.id('users'),
    calculatorType: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    if (args.calculatorType) {
      return await ctx.db
        .query('savedCalculations')
        .withIndex('by_user_and_type', (q) =>
          q.eq('userId', args.userId).eq('calculatorType', args.calculatorType!)
        )
        .order('desc')
        .take(args.limit ?? 50)
    }

    return await ctx.db
      .query('savedCalculations')
      .withIndex('by_user_id', (q) => q.eq('userId', args.userId))
      .order('desc')
      .take(args.limit ?? 50)
  },
})

export const getById = query({
  args: { calculationId: v.id('savedCalculations') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.calculationId)
  },
})

export const save = mutation({
  args: {
    userId: v.id('users'),
    calculatorType: v.string(),
    name: v.string(),
    inputs: v.any(),
    results: v.any(),
  },
  handler: async (ctx, args) => {
    const now = Date.now()

    return await ctx.db.insert('savedCalculations', {
      userId: args.userId,
      calculatorType: args.calculatorType,
      name: args.name,
      inputs: args.inputs,
      results: args.results,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const update = mutation({
  args: {
    calculationId: v.id('savedCalculations'),
    name: v.optional(v.string()),
    inputs: v.optional(v.any()),
    results: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const updates: Record<string, unknown> = { updatedAt: Date.now() }
    if (args.name !== undefined) updates.name = args.name
    if (args.inputs !== undefined) updates.inputs = args.inputs
    if (args.results !== undefined) updates.results = args.results

    await ctx.db.patch(args.calculationId, updates)
  },
})

export const remove = mutation({
  args: { calculationId: v.id('savedCalculations') },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.calculationId)
  },
})

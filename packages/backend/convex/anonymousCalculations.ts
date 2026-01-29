import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

export const list = query({
  args: {
    sessionId: v.string(),
    calculatorType: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now()

    let results
    if (args.calculatorType) {
      results = await ctx.db
        .query('anonymousCalculations')
        .withIndex('by_session_and_type', (q) =>
          q.eq('sessionId', args.sessionId).eq('calculatorType', args.calculatorType!)
        )
        .order('desc')
        .take(args.limit ?? 50)
    } else {
      results = await ctx.db
        .query('anonymousCalculations')
        .withIndex('by_session_id', (q) => q.eq('sessionId', args.sessionId))
        .order('desc')
        .take(args.limit ?? 50)
    }

    // Filter out expired calculations
    return results.filter((calc) => calc.expiresAt > now)
  },
})

export const save = mutation({
  args: {
    sessionId: v.string(),
    calculatorType: v.string(),
    name: v.string(),
    inputs: v.any(),
    results: v.any(),
  },
  handler: async (ctx, args) => {
    const now = Date.now()

    return await ctx.db.insert('anonymousCalculations', {
      sessionId: args.sessionId,
      calculatorType: args.calculatorType,
      name: args.name,
      inputs: args.inputs,
      results: args.results,
      expiresAt: now + THIRTY_DAYS_MS,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const remove = mutation({
  args: { calculationId: v.id('anonymousCalculations') },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.calculationId)
  },
})

export const migrateToUser = mutation({
  args: {
    sessionId: v.string(),
    userId: v.id('users'),
  },
  handler: async (ctx, args) => {
    const now = Date.now()

    // Get all anonymous calculations for this session
    const anonymousCalcs = await ctx.db
      .query('anonymousCalculations')
      .withIndex('by_session_id', (q) => q.eq('sessionId', args.sessionId))
      .collect()

    // Filter out expired ones
    const validCalcs = anonymousCalcs.filter((calc) => calc.expiresAt > now)

    // Migrate each calculation to the user's saved calculations
    for (const calc of validCalcs) {
      await ctx.db.insert('savedCalculations', {
        userId: args.userId,
        calculatorType: calc.calculatorType,
        name: calc.name,
        inputs: calc.inputs,
        results: calc.results,
        createdAt: calc.createdAt,
        updatedAt: now,
      })

      // Delete the anonymous calculation
      await ctx.db.delete(calc._id)
    }

    return validCalcs.length
  },
})

export const cleanupExpired = mutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now()

    // Find expired calculations
    const expired = await ctx.db
      .query('anonymousCalculations')
      .withIndex('by_expires_at', (q) => q.lt('expiresAt', now))
      .take(100)

    // Delete them
    for (const calc of expired) {
      await ctx.db.delete(calc._id)
    }

    return expired.length
  },
})

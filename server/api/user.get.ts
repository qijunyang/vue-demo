import { defineEventHandler } from 'h3'

/** GET /api/user returns a fixed demo user as a single JSON object. */
export default defineEventHandler(() => ({ id: 1, name: 'John' }))

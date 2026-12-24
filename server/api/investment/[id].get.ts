import { createError, defineEventHandler, getRouterParam } from 'h3'

const investments = [
  { id: 1, name: 'Global Equity Fund' },
  { id: 2, name: 'Government Bond Fund' }
]

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  if (!id || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    throw createError({ statusCode: 500, statusMessage: 'Invalid investment ID' })
  }

  const investment = investments.find(item => item.id === Number(id))
  if (!investment) {
    throw createError({ statusCode: 404, statusMessage: 'Investment not found' })
  }

  return investment
})

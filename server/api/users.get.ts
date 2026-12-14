import { createError, defineEventHandler, getQuery } from 'h3'

export default defineEventHandler((event) => {
  const { search } = getQuery(event)

  const users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Alice' },
    { id: 3, name: 'David' }
  ]

  if (search === undefined || search === '') return users
  if (typeof search !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'Expected a single search string' })
  }

  const term = search.toLowerCase()

  return users.filter(user =>
    user.name.toLowerCase().includes(term)
  )
})

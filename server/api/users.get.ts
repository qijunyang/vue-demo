export default defineEventHandler((event) => {
  const query = getQuery(event)

  const users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Alice' },
    { id: 3, name: 'David' }
  ]

  const search = query.search as string

  return users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )
})
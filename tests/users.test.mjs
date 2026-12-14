import assert from 'node:assert/strict'
import test from 'node:test'

import { createApp, toNodeListener } from 'h3'
import { fetchNodeRequestHandler } from 'node-mock-http'
import handler from '../server/api/users.get.ts'

const listener = toNodeListener(createApp().use('/api/users', handler))
const getUsers = query => fetchNodeRequestHandler(listener, '/api/users' + query)

const users = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Alice' },
  { id: 3, name: 'David' },
]

for (const [query, expected] of [
  ['', users],
  ['?search=', users],
  ['?search=john', [users[0]]],
  ['?search=LiC', [users[1]]],
  ['?search=unknown', []],
]) {
  test(`GET /api/users${query}`, async () => {
    const response = await getUsers(query)
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), expected)
  })
}

test('rejects repeated search parameters', async () => {
  const response = await getUsers('?search=john&search=alice')
  assert.equal(response.status, 400)
})

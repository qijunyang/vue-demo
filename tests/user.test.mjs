import assert from 'node:assert/strict'
import test from 'node:test'

import { createApp, toNodeListener } from 'h3'
import { fetchNodeRequestHandler } from 'node-mock-http'
import handler from '../server/api/user.get.ts'

test('GET /api/user returns a single mock user as JSON', async () => {
  const listener = toNodeListener(createApp().use('/api/user', handler))
  const response = await fetchNodeRequestHandler(listener, '/api/user')

  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /^application\/json\b/)
  assert.deepEqual(await response.json(), { id: 1, name: 'John' })
})

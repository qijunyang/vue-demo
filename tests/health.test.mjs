import assert from 'node:assert/strict'
import test from 'node:test'

import { createApp, toNodeListener } from 'h3'
import { fetchNodeRequestHandler } from 'node-mock-http'
import handler from '../server/api/health.get.ts'

test('GET /api/health returns 200 and ok', async () => {
  const listener = toNodeListener(createApp().use('/api/health', handler))
  const response = await fetchNodeRequestHandler(listener, '/api/health')

  assert.equal(response.status, 200)
  assert.equal(await response.text(), 'ok')
})

import assert from 'node:assert/strict'
import test from 'node:test'

import handler from '../server/api/slow.get.ts'

test('GET /api/slow waits two seconds before returning ok', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const response = handler()
  t.mock.timers.tick(1999)
  await Promise.resolve()
  assert.equal(await Promise.race([response, 'pending']), 'pending')

  t.mock.timers.tick(1)
  assert.equal(await response, 'ok')
})

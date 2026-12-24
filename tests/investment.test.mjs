import assert from 'node:assert/strict'
import test from 'node:test'

import { createApp, createRouter, toNodeListener } from 'h3'
import { fetchNodeRequestHandler } from 'node-mock-http'
import handler from '../server/api/investment/[id].get.ts'

const router = createRouter().get('/api/investment/:id', handler)
const listener = toNodeListener(createApp().use(router))
const getInvestment = id => fetchNodeRequestHandler(listener, '/api/investment/' + id)

test('returns the requested investment', async () => {
  const response = await getInvestment('2')
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { id: 2, name: 'Government Bond Fund' })
})

test('returns 404 for an unknown investment', async () => {
  const response = await getInvestment('999')
  assert.equal(response.status, 404)
})

for (const id of ['abc', '1.5', '0', '01', '1e0', '9007199254740992']) {
  test(`returns 500 for invalid investment ID ${id}`, async () => {
    const response = await getInvestment(id)
    assert.equal(response.status, 500)
  })
}

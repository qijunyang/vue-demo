import { defineEventHandler } from 'h3'

export default defineEventHandler(async () => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  return 'ok'
})

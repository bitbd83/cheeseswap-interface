import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { CurrencyAmount, Token, TokenAmount } from '@cheeseswapv2/sdk'
import { createServer } from 'vite'

let server
let percentageAmountSpend

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  ;({ percentageAmountSpend } = await server.ssrLoadModule('/src/utils/maxAmountSpend.ts'))
})

after(async () => {
  await server?.close()
})

test('percentages use the token balance with integer precision', () => {
  const token = new Token(56, '0x0000000000000000000000000000000000000001', 18)
  const balance = new TokenAmount(token, '1000000000000000003')
  assert.deepEqual(
    [25, 50, 75, 100].map(percentage => percentageAmountSpend(balance, percentage).raw.toString()),
    ['250000000000000000', '500000000000000001', '750000000000000002', '1000000000000000003']
  )
})

test('native amounts reserve gas at max and never exceed the spendable balance', () => {
  const balance = CurrencyAmount.ether('1000000000000000000')
  assert.deepEqual(
    [25, 50, 75, 100].map(percentage => percentageAmountSpend(balance, percentage).raw.toString()),
    ['250000000000000000', '500000000000000000', '750000000000000000', '990000000000000000']
  )
  const lowBalance = CurrencyAmount.ether('12000000000000000')
  assert.equal(percentageAmountSpend(lowBalance, 25).raw.toString(), '2000000000000000')
  assert.equal(percentageAmountSpend(CurrencyAmount.ether('10000000000000000'), 100).raw.toString(), '0')
})

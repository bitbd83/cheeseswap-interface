import { CurrencyAmount, ETHER, JSBI, Token, TokenAmount } from '@cheeseswapv2/sdk'
import { MIN_ETH } from '../constants'

/**
 * Given some token amount, return the max that can be spent of it
 * @param currencyAmount to return max of
 */
export function maxAmountSpend(currencyAmount: CurrencyAmount): CurrencyAmount
export function maxAmountSpend(currencyAmount?: CurrencyAmount): CurrencyAmount | undefined
export function maxAmountSpend(currencyAmount?: CurrencyAmount): CurrencyAmount | undefined {
  if (!currencyAmount) return undefined
  if (currencyAmount.currency === ETHER) {
    if (JSBI.greaterThan(currencyAmount.raw, MIN_ETH)) {
      return CurrencyAmount.ether(JSBI.subtract(currencyAmount.raw, MIN_ETH))
    } else {
      return CurrencyAmount.ether(JSBI.BigInt(0))
    }
  }
  return currencyAmount
}

export function percentageAmountSpend(currencyAmount: CurrencyAmount, percentage: 25 | 50 | 75 | 100): CurrencyAmount {
  const maxAmount = maxAmountSpend(currencyAmount)
  const raw = JSBI.divide(JSBI.multiply(currencyAmount.raw, JSBI.BigInt(percentage)), JSBI.BigInt(100))
  const spendableRaw = JSBI.greaterThan(raw, maxAmount.raw) ? maxAmount.raw : raw
  return currencyAmount.currency instanceof Token
    ? new TokenAmount(currencyAmount.currency, spendableRaw)
    : CurrencyAmount.ether(spendableRaw)
}

import type { Ipo, IpoWithProfit } from './types'
import { getMockIpos } from './mockData'
import { parsePriceRange } from './mockData'

const REFRESH_INTERVAL_MS = 5 * 60 * 1000 // 5 minutes

export const REFRESH_INTERVAL_MINUTES = REFRESH_INTERVAL_MS / 60 / 1000

/** Fetch IPOs: use /api/ipos if available (serverless with API key), else mock */
export async function fetchIpos(): Promise<Ipo[]> {
  try {
    const res = await fetch('/api/ipos')
    if (res.ok) {
      const data = await res.json()
      const list = data?.ipos ?? data?.data ?? data
      if (Array.isArray(list) && list.length > 0) return list as Ipo[]
    }
  } catch {
    // ignore
  }
  return getMockIpos()
}

/** Build IpoWithProfit from Ipo (uses GMP mean and upper price band) */
export function toIpoWithProfit(ipo: Ipo): IpoWithProfit | null {
  const band = parsePriceRange(ipo.priceRange)
  const gmp = ipo.gmp?.aggregations
  if (!band || !gmp) return null
  const upperPrice = band.high
  const gmpValue = gmp.mean
  const expectedListingPrice = upperPrice + gmpValue
  const gmpPercent = (gmpValue / upperPrice) * 100
  const profitPercent = (gmpValue / upperPrice) * 100
  return {
    ipo,
    upperPrice,
    gmpValue,
    gmpPercent,
    expectedListingPrice,
    profitPercent,
  }
}

/** Sort by profit % descending (higher profit on top) */
export function sortByProfit(ipos: IpoWithProfit[]): IpoWithProfit[] {
  return [...ipos].sort((a, b) => b.profitPercent - a.profitPercent)
}

export function getRefreshIntervalMs(): number {
  return REFRESH_INTERVAL_MS
}

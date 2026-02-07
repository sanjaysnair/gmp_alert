export interface GmpAggregations {
  min: number
  max: number
  mean: number
  median: number
  mode: number
}

export interface GmpSource {
  name: string
  gmpPrice: number
}

export interface Gmp {
  lastUpdatedAt?: string
  aggregations: GmpAggregations
  sources: GmpSource[]
}

export interface Ipo {
  id: string
  name: string
  symbol: string
  slug: string
  type?: string
  startDate?: string
  endDate?: string
  listingDate?: string
  priceRange?: string
  listingGain?: string | null
  minQty?: number
  minAmount?: number
  issueSize?: string
  status?: string
  logo?: string
  gmp?: Gmp
}

/** Parsed for display: upper price of band and GMP-based profit % */
export interface IpoWithProfit {
  ipo: Ipo
  upperPrice: number
  gmpValue: number
  gmpPercent: number
  expectedListingPrice: number
  profitPercent: number
}

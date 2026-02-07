import type { Ipo } from './types'

/** Parse "95-100" -> { low: 95, high: 100 } */
function parsePriceRange(range: string | undefined): { low: number; high: number } | null {
  if (!range) return null
  const parts = range.split('-').map((s) => parseFloat(s.trim()))
  if (parts.length >= 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1]))
    return { low: parts[0], high: parts[1] }
  return null
}

/** Mock upcoming/open IPOs with GMP for demo. Replace with API when you have ipoalerts GMP addon. */
export function getMockIpos(): Ipo[] {
  const now = new Date()
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  const inDays = (n: number) => {
    const d = new Date(now)
    d.setDate(d.getDate() + n)
    return d
  }

  return [
    {
      id: 'ipo-mock-1',
      name: 'TechSolutions India Ltd',
      symbol: 'TECHSOL',
      slug: 'techsolutions-india',
      type: 'EQ',
      startDate: fmt(inDays(-2)),
      endDate: fmt(inDays(2)),
      listingDate: fmt(inDays(8)),
      priceRange: '320-336',
      minQty: 44,
      minAmount: 14784,
      issueSize: '1,250 Cr',
      status: 'open',
      gmp: {
        lastUpdatedAt: new Date().toISOString(),
        aggregations: { min: 85, max: 92, mean: 88, median: 88, mode: 88 },
        sources: [
          { name: 'source1', gmpPrice: 88 },
          { name: 'source2', gmpPrice: 92 },
        ],
      },
    },
    {
      id: 'ipo-mock-2',
      name: 'Green Energy Ventures Ltd',
      symbol: 'GREENEN',
      slug: 'green-energy-ventures',
      type: 'EQ',
      startDate: fmt(inDays(3)),
      endDate: fmt(inDays(7)),
      listingDate: fmt(inDays(14)),
      priceRange: '185-195',
      minQty: 77,
      minAmount: 15015,
      issueSize: '450 Cr',
      status: 'upcoming',
      gmp: {
        lastUpdatedAt: new Date().toISOString(),
        aggregations: { min: 42, max: 48, mean: 45, median: 45, mode: 45 },
        sources: [{ name: 'source1', gmpPrice: 45 }],
      },
    },
    {
      id: 'ipo-mock-3',
      name: 'PharmaCare Innovations Ltd',
      symbol: 'PHARMAC',
      slug: 'pharmacare-innovations',
      type: 'EQ',
      startDate: fmt(inDays(1)),
      endDate: fmt(inDays(5)),
      listingDate: fmt(inDays(12)),
      priceRange: '520-548',
      minQty: 27,
      minAmount: 14796,
      issueSize: '2,100 Cr',
      status: 'upcoming',
      gmp: {
        lastUpdatedAt: new Date().toISOString(),
        aggregations: { min: 120, max: 135, mean: 128, median: 128, mode: 128 },
        sources: [
          { name: 'source1', gmpPrice: 128 },
          { name: 'source2', gmpPrice: 135 },
        ],
      },
    },
    {
      id: 'ipo-mock-4',
      name: 'FinServe Capital Ltd',
      symbol: 'FINSERVE',
      slug: 'finserve-capital',
      type: 'EQ',
      startDate: fmt(inDays(-1)),
      endDate: fmt(inDays(3)),
      listingDate: fmt(inDays(10)),
      priceRange: '268-282',
      minQty: 53,
      minAmount: 14946,
      issueSize: '890 Cr',
      status: 'open',
      gmp: {
        lastUpdatedAt: new Date().toISOString(),
        aggregations: { min: 55, max: 62, mean: 58, median: 58, mode: 58 },
        sources: [{ name: 'source1', gmpPrice: 58 }],
      },
    },
    {
      id: 'ipo-mock-5',
      name: 'AutoParts Manufacturing Ltd',
      symbol: 'AUTOPARTS',
      slug: 'autoparts-manufacturing',
      type: 'SME',
      startDate: fmt(inDays(5)),
      endDate: fmt(inDays(9)),
      listingDate: fmt(inDays(16)),
      priceRange: '98-103',
      minQty: 1200,
      minAmount: 123600,
      issueSize: '125 Cr',
      status: 'upcoming',
      gmp: {
        lastUpdatedAt: new Date().toISOString(),
        aggregations: { min: 18, max: 22, mean: 20, median: 20, mode: 20 },
        sources: [{ name: 'source1', gmpPrice: 20 }],
      },
    },
  ]
}

export { parsePriceRange }

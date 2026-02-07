/**
 * Vercel serverless: proxy to ipoalerts.in when IPOALERTS_API_KEY is set.
 * Returns open + upcoming IPOs with GMP (if addon enabled). Otherwise returns 404 so frontend uses mock.
 */

const API_BASE = 'https://api.ipoalerts.in'

async function fetchIpos(status, apiKey, includeGmp = true) {
  const params = new URLSearchParams({ status, limit: '50', page: '1' })
  if (includeGmp) params.set('includeGmp', 'true')
  const res = await fetch(`${API_BASE}/ipos?${params}`, {
    headers: { 'x-api-key': apiKey },
  })
  if (!res.ok) return []
  const data = await res.json()
  return data.ipos || data.data || []
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=300')

  const apiKey = process.env.IPOALERTS_API_KEY
  if (!apiKey) {
    res.status(404).json({ error: 'API key not configured', ipos: [] })
    return
  }

  try {
    const [open, upcoming] = await Promise.all([
      fetchIpos('open', apiKey),
      fetchIpos('upcoming', apiKey),
    ])
    const combined = [...open, ...upcoming]
    const seen = new Set()
    const ipos = combined.filter((ipo) => {
      if (seen.has(ipo.id)) return false
      seen.add(ipo.id)
      return true
    })
    res.status(200).json({ ipos })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to fetch IPOs', ipos: [] })
  }
}

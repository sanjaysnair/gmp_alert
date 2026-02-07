import { useEffect, useState, useCallback } from 'react'
import {
  fetchIpos,
  toIpoWithProfit,
  sortByProfit,
  getRefreshIntervalMs,
  REFRESH_INTERVAL_MINUTES,
} from './data'
import type { IpoWithProfit } from './types'
import './App.css'

function formatDate(s: string | undefined): string {
  if (!s) return '–'
  try {
    const d = new Date(s)
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return s
  }
}

function formatTime(iso: string | undefined): string {
  if (!iso) return '–'
  try {
    return new Date(iso).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  } catch {
    return iso
  }
}

function Countdown({ nextRefreshAt }: { nextRefreshAt: number }) {
  const [secs, setSecs] = useState(() => Math.max(0, Math.floor((nextRefreshAt - Date.now()) / 1000)))
  useEffect(() => {
    const t = setInterval(() => {
      const left = Math.max(0, Math.floor((nextRefreshAt - Date.now()) / 1000))
      setSecs(left)
    }, 1000)
    return () => clearInterval(t)
  }, [nextRefreshAt])
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return (
    <span className="countdown">
      Next refresh in {m}:{s.toString().padStart(2, '0')}
    </span>
  )
}

export default function App() {
  const [list, setList] = useState<IpoWithProfit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [nextRefreshAt, setNextRefreshAt] = useState(0)
  const refreshIntervalMs = getRefreshIntervalMs()

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const ipos = await fetchIpos()
      const withProfit = ipos.map(toIpoWithProfit).filter((x): x is IpoWithProfit => x != null)
      setList(sortByProfit(withProfit))
      setLastUpdated(new Date().toISOString())
      setNextRefreshAt(Date.now() + refreshIntervalMs)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [refreshIntervalMs])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    if (nextRefreshAt <= 0) return
    const t = setTimeout(load, refreshIntervalMs)
    return () => clearTimeout(t)
  }, [nextRefreshAt, load, refreshIntervalMs])

  return (
    <div className="app">
      <header className="header">
        <h1>IPO GMP Tracker</h1>
        <p className="subtitle">Upcoming IPOs in India · Grey Market Premium</p>
        <div className="meta">
          {lastUpdated && (
            <span className="last-updated">Updated {formatTime(lastUpdated)}</span>
          )}
          {nextRefreshAt > Date.now() && <Countdown nextRefreshAt={nextRefreshAt} />}
          <span className="refresh-info">Auto-refresh every {REFRESH_INTERVAL_MINUTES} min</span>
          <button type="button" className="refresh-btn" onClick={load} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh now'}
          </button>
        </div>
      </header>

      {error && (
        <div className="banner error">
          {error}
          <button type="button" onClick={load}>Retry</button>
        </div>
      )}

      {loading && list.length === 0 ? (
        <div className="loading">Loading IPO & GMP data…</div>
      ) : (
        <div className="table-wrap">
          <table className="ipo-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Company</th>
                <th>Price band</th>
                <th>GMP (₹)</th>
                <th>GMP %</th>
                <th>Est. listing</th>
                <th>Profit %</th>
                <th>Issue size</th>
                <th>Open – Close</th>
                <th>Listing</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((row, i) => (
                <tr key={row.ipo.id}>
                  <td className="rank">{i + 1}</td>
                  <td className="company">
                    <strong>{row.ipo.name}</strong>
                    <span className="symbol">{row.ipo.symbol}</span>
                  </td>
                  <td>₹{row.ipo.priceRange}</td>
                  <td className="gmp">₹{row.gmpValue}</td>
                  <td>{row.gmpPercent.toFixed(1)}%</td>
                  <td>₹{row.expectedListingPrice}</td>
                  <td className="profit">{row.profitPercent.toFixed(1)}%</td>
                  <td>{row.ipo.issueSize ?? '–'}</td>
                  <td>
                    {formatDate(row.ipo.startDate)} – {formatDate(row.ipo.endDate)}
                  </td>
                  <td>{formatDate(row.ipo.listingDate)}</td>
                  <td>
                    <span className={`status status-${row.ipo.status ?? ''}`}>
                      {row.ipo.status ?? '–'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <footer className="footer">
        <p>
          Sorted by <strong>profit %</strong> (higher first). GMP is indicative; verify with
          official sources before investing.
        </p>
        <p>
          To use live data, deploy with <code>IPOALERTS_API_KEY</code> and GMP addon on{' '}
          <a href="https://ipoalerts.in" target="_blank" rel="noopener noreferrer">
            ipoalerts.in
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

import React from 'react'
import StatCard from './StatCard'

export default function TopSummary({ items }) {
  const total = items.length
  const states = new Set(items.map(i => i.state).filter(Boolean)).size
  const mostCommonType = (() => {
    const freq = {}
    items.forEach(i => {
      const t = i.brewery_type || 'unknown'
      freq[t] = (freq[t] || 0) + 1
    })
    const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1])
    return sorted[0] ? `${sorted[0][0]} (${sorted[0][1]})` : '—'
  })()

  return (
    <div className="top-summary">
      <StatCard title="Total" value={total} subtitle="Breweries" icon={<span>🍺</span>} />
      <StatCard title="States" value={states} subtitle="Represented" icon={<span>📍</span>} />
      <StatCard title="Top Type" value={mostCommonType} subtitle="Mode" icon={<span>🏷️</span>} />
    </div>
  )
}

import React, { useState, useMemo } from 'react'
import SearchBar from './SearchBar'
import BreweryList from './BreweryList'
import BreweryTypeChart from './BreweryTypeChart'
import StateChart from './StateChart'
import BreweryInsights from './BreweryInsights'

export default function Dashboard({ items, loading }) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [stateFilter, setStateFilter] = useState('all')
  const [minCityLen, setMinCityLen] = useState(0)

  const types = useMemo(() => {
    const s = new Set(items.map(i => i.brewery_type).filter(Boolean))
    return ['all', ...Array.from(s)]
  }, [items])

  const states = useMemo(() => {
    const s = new Set(items.map(i => i.state).filter(Boolean))
    return ['all', ...Array.from(s)]
  }, [items])

  const filtered = useMemo(() => {
    return items
      .filter(i => i.name.toLowerCase().includes(query.toLowerCase()))
      .filter(i => (typeFilter === 'all' ? true : i.brewery_type === typeFilter))
      .filter(i => (stateFilter === 'all' ? true : i.state === stateFilter))
      .filter(i => (i.city ? i.city.length >= minCityLen : false))
  }, [items, query, typeFilter, stateFilter, minCityLen])

  const total = items.length
  const uniqueStates = new Set(items.map(i => i.state).filter(Boolean)).size
  const mostCommonType = useMemo(() => {
    const freq = {}
    items.forEach(i => {
      const t = i.brewery_type || 'unknown'
      freq[t] = (freq[t] || 0) + 1
    })
    const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1])
    return sorted[0] ? `${sorted[0][0]} (${sorted[0][1]})` : '—'
  }, [items])

  return (
    <section className="dashboard">
      <div className="summary-cards">
        <div className="card">
          <h3>Total Breweries</h3>
          <div className="stat">{total}</div>
        </div>
        <div className="card">
          <h3>States Represented</h3>
          <div className="stat">{uniqueStates}</div>
        </div>
        <div className="card">
          <h3>Top Type</h3>
          <div className="stat">{mostCommonType}</div>
        </div>
      </div>

      <div className="charts-section">
        <h2>📈 Data Insights</h2>
        <BreweryInsights items={items} />
        <div className="charts-grid">
          <BreweryTypeChart items={items} />
          <StateChart items={items} />
        </div>
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        types={types}
        stateFilter={stateFilter}
        setStateFilter={setStateFilter}
        states={states}
        minCityLen={minCityLen}
        setMinCityLen={setMinCityLen}
      />

      {loading ? (
        <div className="loading">Loading…</div>
      ) : (
        <BreweryList items={filtered} />
      )}
    </section>
  )
}

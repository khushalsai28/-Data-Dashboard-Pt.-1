import React, { useEffect, useState, useMemo } from 'react'
import Header from './components/Header'
import TopSummary from './components/TopSummary'
import Dashboard from './components/Dashboard'
import sampleData from './data/sample.json'

export default function App() {
  const [breweries, setBreweries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBreweries = async () => {
      setLoading(true)
      try {
        const res = await fetch('https://api.openbrewerydb.org/breweries?per_page=50')
        if (!res.ok) throw new Error('Network response not ok')
        const data = await res.json()
        // If API returns too few results, fall back to sample dataset
        if (!Array.isArray(data) || data.length < 10) {
          console.warn('API returned insufficient items, using sample data')
          setBreweries(sampleData)
        } else {
          setBreweries(data)
        }
      } catch (err) {
        console.error('Fetch error — using local sample data', err)
        setBreweries(sampleData)
      } finally {
        setLoading(false)
      }
    }
    fetchBreweries()
  }, [])

  return (
    <div className="app-root">
      <Header />
      <main>
        <TopSummary items={breweries} />
        <Dashboard items={breweries} loading={loading} />
      </main>
    </div>
  )
}

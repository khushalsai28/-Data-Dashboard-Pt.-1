import React, { useEffect, useState, useMemo } from 'react'
import Header from './components/Header'
import TopSummary from './components/TopSummary'
import Dashboard from './components/Dashboard'

export default function App() {
  const [breweries, setBreweries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBreweries = async () => {
      setLoading(true)
      try {
        const res = await fetch('https://api.openbrewerydb.org/breweries?per_page=50')
        const data = await res.json()
        setBreweries(data)
      } catch (err) {
        console.error('Fetch error', err)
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

import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import DetailView from './components/DetailView'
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
        <Routes>
          <Route path="/" element={<Dashboard items={breweries} loading={loading} />} />
          <Route path="/brewery/:id" element={<DetailView items={breweries} />} />
        </Routes>
      </main>
    </div>
  )
}

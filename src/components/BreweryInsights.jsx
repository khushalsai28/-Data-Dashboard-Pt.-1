import React, { useMemo } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{payload[0].name}</p>
        <p className="value">{payload[0].value} breweries</p>
        <p className="percent">{payload[0].payload.percent}%</p>
      </div>
    )
  }
  return null
}

export default function BreweryInsights({ items }) {
  const COLORS = [
    '#a78bfa',
    '#8b5cf6',
    '#7c3aed',
    '#6d28d9',
    '#5b21b6',
    '#6366f1',
    '#818cf8',
    '#c4b5fd',
  ]

  const chartData = useMemo(() => {
    const counts = {}
    items.forEach(item => {
      const type = item.brewery_type || 'Unknown'
      counts[type] = (counts[type] || 0) + 1
    })
    
    const total = items.length
    return Object.entries(counts)
      .map(([name, value]) => ({
        name,
        value,
        percent: ((value / total) * 100).toFixed(1),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
  }, [items])

  const stats = useMemo(() => {
    const typeCount = new Set(items.map(i => i.brewery_type).filter(Boolean)).size
    const stateCount = new Set(items.map(i => i.state).filter(Boolean)).size
    const websiteCount = items.filter(i => i.website_url).length
    const phoneCount = items.filter(i => i.phone).length
    
    return {
      typeCount,
      stateCount,
      websiteCount,
      phoneCount,
    }
  }, [items])

  if (!chartData.length) return null

  return (
    <div className="insights-container">
      <div className="insights-grid">
        <div className="chart-container pie-chart">
          <div className="chart-header">
            <h3>🍺 Brewery Type Mix</h3>
            <p className="chart-subtitle">Percentage breakdown of types</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${percent}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-info">
              <div className="stat-value">{stats.typeCount}</div>
              <div className="stat-label">Brewery Types</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🗺️</div>
            <div className="stat-info">
              <div className="stat-value">{stats.stateCount}</div>
              <div className="stat-label">States</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🌐</div>
            <div className="stat-info">
              <div className="stat-value">{stats.websiteCount}</div>
              <div className="stat-label">Have Website</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📞</div>
            <div className="stat-info">
              <div className="stat-value">{stats.phoneCount}</div>
              <div className="stat-label">Have Phone</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

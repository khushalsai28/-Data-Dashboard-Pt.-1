import React from 'react'

export default function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="stat-pad">
      <div className="stat-pad-icon">{icon}</div>
      <div className="stat-pad-body">
        <div className="stat-pad-title">{title}</div>
        <div className="stat-pad-value">{value}</div>
        {subtitle && <div className="stat-pad-sub">{subtitle}</div>}
      </div>
    </div>
  )
}

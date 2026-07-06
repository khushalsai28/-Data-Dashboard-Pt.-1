import React from 'react'

export default function Header() {
  return (
    <header className="site-header">
      <div className="logo">🌑 <span>AstroDash</span></div>
      <nav className="side-nav">
        <ul>
          <li>🏠 <span>Dashboard</span></li>
          <li>🔎 <span>Search</span></li>
          <li>ℹ️ <span>About</span></li>
        </ul>
      </nav>
    </header>
  )
}

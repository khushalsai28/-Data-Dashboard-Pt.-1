import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo-link">
        <div className="logo">🌑 <span>AstroDash</span></div>
      </Link>
      <nav className="side-nav">
        <ul>
          <li><Link to="/"><span>🏠 Dashboard</span></Link></li>
          <li><a href="#search"><span>🔎 Search</span></a></li>
          <li><a href="#about"><span>ℹ️ About</span></a></li>
        </ul>
      </nav>
    </header>
  )
}

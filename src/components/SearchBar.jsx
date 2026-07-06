import React from 'react'

export default function SearchBar({ query, setQuery, typeFilter, setTypeFilter, types }) {
  return (
    <div className="controls">
      <input
        aria-label="Search"
        placeholder="Search breweries by name"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <label className="filter">
        Type:
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          {types.map(t => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

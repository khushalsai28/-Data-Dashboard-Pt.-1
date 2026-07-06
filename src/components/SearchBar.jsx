import React from 'react'

export default function SearchBar({
  query,
  setQuery,
  typeFilter,
  setTypeFilter,
  types,
  stateFilter,
  setStateFilter,
  states,
  minCityLen,
  setMinCityLen,
}) {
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

      <div className="state-filter">
        <div className="state-label">State:</div>
        <div className="state-options">
          <label>
            <input
              type="radio"
              name="state"
              value="all"
              checked={stateFilter === 'all'}
              onChange={() => setStateFilter('all')}
            />
            All
          </label>
          {states.slice(0, 6).map(s => (
            <label key={s}>
              <input
                type="radio"
                name="state"
                value={s}
                checked={stateFilter === s}
                onChange={() => setStateFilter(s)}
              />
              {s}
            </label>
          ))}
        </div>
      </div>

      <label className="slider">
        Min city length: <strong>{minCityLen}</strong>
        <input
          type="range"
          min="0"
          max="20"
          value={minCityLen}
          onChange={e => setMinCityLen(Number(e.target.value))}
        />
      </label>
    </div>
  )
}

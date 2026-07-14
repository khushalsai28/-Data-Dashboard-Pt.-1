import React from 'react'
import { Link } from 'react-router-dom'

export default function BreweryList({ items }) {
  if (!items.length) return <div className="no-results">No results</div>

  return (
    <table className="breweries">
      <thead>
        <tr>
          <th>Name</th>
          <th>Location</th>
          <th>Type</th>
          <th>Website</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id} className="brewery-row">
            <td>
              <Link to={`/brewery/${item.id}`} className="brewery-link">
                {item.name}
              </Link>
            </td>
            <td>
              {item.city}, {item.state}
            </td>
            <td>{item.brewery_type}</td>
            <td>
              {item.website_url ? (
                <a href={item.website_url} target="_blank" rel="noreferrer">
                  site
                </a>
              ) : (
                '—'
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

import React from 'react'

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
          <tr key={item.id}>
            <td>{item.name}</td>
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

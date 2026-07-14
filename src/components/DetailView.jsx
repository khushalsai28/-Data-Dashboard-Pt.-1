import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function DetailView({ items }) {
  const { id } = useParams()
  const brewery = items.find(b => b.id === id)

  if (!brewery) {
    return (
      <div className="detail-view">
        <Link to="/" className="back-link">← Back to Dashboard</Link>
        <div className="no-results">Brewery not found</div>
      </div>
    )
  }

  return (
    <div className="detail-view">
      <Link to="/" className="back-link">← Back to Dashboard</Link>
      
      <div className="detail-container">
        <div className="detail-hero">
          <div className="brewery-badge">{brewery.brewery_type}</div>
          <h1>{brewery.name}</h1>
          <div className="brewery-location">
            {brewery.city}, {brewery.state}
          </div>
        </div>

        <div className="detail-highlights">
          <div className="highlight-card">
            <div className="highlight-label">Location</div>
            <div className="highlight-value">
              {brewery.city}, {brewery.state}
            </div>
          </div>
          <div className="highlight-card">
            <div className="highlight-label">Type</div>
            <div className="highlight-value">{brewery.brewery_type}</div>
          </div>
          <div className="highlight-card">
            <div className="highlight-label">Country</div>
            <div className="highlight-value">{brewery.country || 'USA'}</div>
          </div>
          <div className="highlight-card">
            <div className="highlight-label">Website</div>
            <div className="highlight-value">
              {brewery.website_url ? (
                <a href={brewery.website_url} target="_blank" rel="noreferrer">
                  Visit Site
                </a>
              ) : (
                '—'
              )}
            </div>
          </div>
        </div>

        <div className="detail-sections">
          <section className="detail-section">
            <h2>📍 Location Details</h2>
            <div className="section-grid">
              <div className="info-item">
                <span className="info-label">City:</span>
                <span className="info-value">{brewery.city || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">State:</span>
                <span className="info-value">{brewery.state || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Country:</span>
                <span className="info-value">{brewery.country || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Postal Code:</span>
                <span className="info-value">{brewery.postal_code || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Street:</span>
                <span className="info-value">{brewery.street || '—'}</span>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>📞 Contact Information</h2>
            <div className="section-grid">
              <div className="info-item">
                <span className="info-label">Phone:</span>
                <span className="info-value">
                  {brewery.phone ? (
                    <a href={`tel:${brewery.phone}`}>{brewery.phone}</a>
                  ) : (
                    '—'
                  )}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Website:</span>
                <span className="info-value">
                  {brewery.website_url ? (
                    <a href={brewery.website_url} target="_blank" rel="noreferrer">
                      {brewery.website_url}
                    </a>
                  ) : (
                    '—'
                  )}
                </span>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>🏢 Brewery Information</h2>
            <div className="section-grid">
              <div className="info-item">
                <span className="info-label">Brewery Type:</span>
                <span className="info-value">{brewery.brewery_type || '—'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">ID:</span>
                <span className="info-value code">{brewery.id}</span>
              </div>
              {brewery.updated_at && (
                <div className="info-item">
                  <span className="info-label">Last Updated:</span>
                  <span className="info-value">
                    {new Date(brewery.updated_at).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </section>

          {brewery.longitude && brewery.latitude && (
            <section className="detail-section">
              <h2>🗺️ Coordinates</h2>
              <div className="section-grid">
                <div className="info-item">
                  <span className="info-label">Latitude:</span>
                  <span className="info-value">{brewery.latitude}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Longitude:</span>
                  <span className="info-value">{brewery.longitude}</span>
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="detail-footer">
          <Link to="/" className="btn-back">
            ← Back to Dashboard
          </Link>
          <a href={`https://maps.google.com/?q=${brewery.city},${brewery.state}`} 
             target="_blank" 
             rel="noreferrer"
             className="btn-maps">
            View on Maps →
          </a>
        </div>
      </div>
    </div>
  )
}

'use client'

export default function ResponseSection({ loading, response }) {
  return (
    <div className="response-section">
      <div className="section-header">
        <span className="section-icon">◇</span>
        <span className="section-title">AI RESPONSE</span>
        <div className="section-line"></div>
        <div className={`live-indicator ${response ? 'active' : ''}`}>
          <span className="live-dot"></span>
          {response ? 'DATA RECEIVED' : 'AWAITING INPUT'}
        </div>
      </div>

      <div className="response-wrapper">
        <div className="response-content">
          {loading && (
            <div className="loading-animation">
              <div className="loading-bar"></div>
              <div className="loading-bar"></div>
              <div className="loading-bar"></div>
              <span className="loading-text">ANALYZING QUERY...</span>
            </div>
          )}
          
          {!loading && response && (
            <pre className="response-text">
              {JSON.stringify(response, null, 2)}
            </pre>
          )}
          
          {!loading && !response && (
            <div className="empty-state">
              <div className="empty-icon">
                <svg viewBox="0 0 100 100">
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1" 
                    strokeDasharray="5,5"
                  />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="25" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1"
                  />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="10" 
                    fill="currentColor" 
                    opacity="0.3"
                  />
                </svg>
              </div>
              <p>WAITING FOR INPUT...</p>
              <span className="empty-subtitle">
                Enter a query to receive AI-powered financial insights
              </span>
            </div>
          )}
        </div>
        <div className="response-scanline"></div>
      </div>
    </div>
  )
}
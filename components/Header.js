'use client'

export default function Header({ glitchText }) {
  return (
    <header className="header">
      <div className="logo-container">
        <div className="logo-icon">
          <svg viewBox="0 0 100 100" className="logo-svg">
            <polygon 
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" 
              fill="none" 
              stroke="url(#gradient)" 
              strokeWidth="2"
            />
            <polygon 
              points="50,20 80,35 80,65 50,80 20,65 20,35" 
              fill="none" 
              stroke="url(#gradient)" 
              strokeWidth="1.5"
            />
            <circle 
              cx="50" 
              cy="50" 
              r="15" 
              fill="none" 
              stroke="url(#gradient)" 
              strokeWidth="1"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7"/>
                <stop offset="100%" stopColor="#06b6d4"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 
          className={`title ${glitchText ? 'glitch' : ''}`} 
          data-text="FINANCIAL ADVISOR"
        >
          FINANCIAL ADVISOR
        </h1>
      </div>
      <div className="status-bar">
        <div className="status-item">
          <span className="status-dot online"></span>
          <span>SYSTEM ONLINE</span>
        </div>
        <div className="status-item">
          <span className="status-label">VERSION</span>
          <span className="status-value">2.0.47</span>
        </div>
        <div className="status-item">
          <span className="status-label">LATENCY</span>
          <span className="status-value">12ms</span>
        </div>
      </div>
    </header>
  )
}
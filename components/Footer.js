'use client'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stat-box">
        <span className="stat-value">99.9%</span>
        <span className="stat-label">UPTIME</span>
      </div>
      <div className="stat-box">
        <span className="stat-value">∞</span>
        <span className="stat-label">QUERIES</span>
      </div>
      <div className="stat-box">
        <span className="stat-value">AI</span>
        <span className="stat-label">POWERED</span>
      </div>
    </footer>
  )
}
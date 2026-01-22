'use client'

export default function InputSection({ 
  message, 
  setMessage, 
  handleSend, 
  handleKeyPress, 
  loading 
}) {
  return (
    <div className="input-section">
      <div className="section-header">
        <span className="section-icon">◆</span>
        <span className="section-title">QUERY INPUT</span>
        <div className="section-line"></div>
      </div>
      
      <div className="textarea-wrapper">
        <textarea
          rows="4"
          placeholder="Enter your financial query..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="cyber-textarea"
        />
        <div className="textarea-corner tl"></div>
        <div className="textarea-corner tr"></div>
        <div className="textarea-corner bl"></div>
        <div className="textarea-corner br"></div>
      </div>

      <div className="button-row">
        <button 
          onClick={handleSend} 
          disabled={loading}
          className={`cyber-button ${loading ? 'loading' : ''}`}
        >
          <span className="button-content">
            {loading ? (
              <>
                <span className="spinner"></span>
                PROCESSING...
              </>
            ) : (
              <>
                <span className="button-icon">▶</span>
                TRANSMIT
              </>
            )}
          </span>
          <div className="button-glare"></div>
        </button>
      </div>
    </div>
  )
}
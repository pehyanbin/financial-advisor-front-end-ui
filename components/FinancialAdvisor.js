'use client'

import { useState, useEffect } from 'react'
import Header from './Header'
import InputSection from './InputSection'
import ResponseSection from './ResponseSection'
import Footer from './Footer'
import GridBackground from './GridBackground'
import Particles from './Particles'

const API_BASE = "PASTE_YOUR_API_INVOKE_URL_HERE"

export default function FinancialAdvisor() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [glitchText, setGlitchText] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchText(true)
      setTimeout(() => setGlitchText(false), 200)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSend = async () => {
    if (!message) return

    setLoading(true)
    setResponse(null)

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      })

      const data = await res.json()
      setResponse(data)
    } catch (error) {
      console.error("Error calling API:", error)
      setResponse({ error: "Failed to connect to the Financial Advisor API" })
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSend()
    }
  }

  return (
    <div className="app-container">
      <GridBackground />
      <Particles />
      
      <div className="main-content">
        <Header glitchText={glitchText} />
        
        <div className="chat-container">
          <InputSection
            message={message}
            setMessage={setMessage}
            handleSend={handleSend}
            handleKeyPress={handleKeyPress}
            loading={loading}
          />
          
          <ResponseSection
            loading={loading}
            response={response}
          />
        </div>
        
        <Footer />
      </div>
    </div>
  )
}
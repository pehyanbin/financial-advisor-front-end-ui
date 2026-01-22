'use client'

import { useMemo } from 'react'

export default function Particles() {
  const particles = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${3 + Math.random() * 4}s`
    }))
  }, [])

  return (
    <div className="particles">
      {particles.map((particle) => (
        <div 
          key={particle.id} 
          className="particle" 
          style={{
            left: particle.left,
            animationDelay: particle.animationDelay,
            animationDuration: particle.animationDuration
          }}
        />
      ))}
    </div>
  )
}
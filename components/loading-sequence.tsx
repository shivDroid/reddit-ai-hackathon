"use client"

import { useEffect, useState } from "react"

interface LoadingSequenceProps {
  stage: number
}

export default function LoadingSequence({ stage }: LoadingSequenceProps) {
  const [dots, setDots] = useState<Array<{ x: number; y: number; color: string; size: number }>>([])

  useEffect(() => {
    if (stage === 0) {
      // Generate scattered dots
      const newDots = []
      for (let i = 0; i < 50; i++) {
        newDots.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: ["#ff4444", "#44ff44", "#4444ff", "#ffff44", "#ffffff"][Math.floor(Math.random() * 5)],
          size: Math.random() * 4 + 2,
        })
      }
      setDots(newDots)
    }
  }, [stage])

  if (stage === 0) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: 10 }}>
        {dots.map((dot, index) => (
          <div
            key={index}
            className="absolute animate-pulse"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              backgroundColor: dot.color,
              borderRadius: "50%",
              animationDelay: `${index * 0.1}s`,
            }}
          />
        ))}
      </div>
    )
  }

  if (stage === 1) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: 10 }}>
        <div className="text-8xl font-bold tracking-wider animate-fade-in">
          <div className="flex flex-col space-y-4">
            <div className="animate-slide-down" style={{ animationDelay: "0.2s" }}>
              M
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "0.4s" }}>
              I
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "0.6s" }}>
              C
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "0.8s" }}>
              R
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "1.0s" }}>
              O
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "1.2s" }}>
              F
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "1.4s" }}>
              O
            </div>
            <div className="animate-slide-down" style={{ animationDelay: "1.6s" }}>
              X
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

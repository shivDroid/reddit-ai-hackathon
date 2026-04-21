"use client"

import { useState, useEffect } from "react"
import GeometricNetwork from "@/components/geometric-network"
import LoadingAnimation from "@/components/loading-animation"
import MainContent from "@/components/main-content"

export default function HackathonPage() {
  const [loadingPhase, setLoadingPhase] = useState(0)
  // 0: scattered points, 1: network formation, 2: text reveal, 3: content ready

  useEffect(() => {
    const timers = [
      setTimeout(() => setLoadingPhase(1), 2000), // Form network
      setTimeout(() => setLoadingPhase(2), 4000), // Show MICROFOX
      setTimeout(() => setLoadingPhase(3), 6000), // Show content
    ]

    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <GeometricNetwork phase={loadingPhase} />

      {loadingPhase < 3 && <LoadingAnimation phase={loadingPhase} />}

      {loadingPhase >= 3 && <MainContent />}
    </div>
  )
}

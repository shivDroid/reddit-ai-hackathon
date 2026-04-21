"use client"

import { useEffect, useRef } from "react"

interface GeometricNetworkProps {
  phase: number
}

export default function GeometricNetwork({ phase }: GeometricNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff", "#ffffff", "#ffa500"]

    // Create nodes in a more structured pattern
    const nodes: Array<{ x: number; y: number; color: string; targetX: number; targetY: number }> = []

    // Generate initial scattered positions and target network positions
    for (let i = 0; i < 120; i++) {
      const targetX = (i % 12) * (canvas.width / 11) + Math.random() * 100 - 50
      const targetY = Math.floor(i / 12) * (canvas.height / 10) + Math.random() * 100 - 50

      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        targetX,
        targetY,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (phase >= 1) {
        // Move nodes toward their target positions
        nodes.forEach((node) => {
          const dx = node.targetX - node.x
          const dy = node.targetY - node.y
          node.x += dx * 0.02
          node.y += dy * 0.02
        })

        // Draw connections between nearby nodes
        ctx.strokeStyle = "rgba(255, 255, 255, 0.3)"
        ctx.lineWidth = 1

        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x
            const dy = nodes[i].y - nodes[j].y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 120) {
              ctx.beginPath()
              ctx.moveTo(nodes[i].x, nodes[i].y)
              ctx.lineTo(nodes[j].x, nodes[j].y)
              ctx.stroke()
            }
          }
        }
      }

      // Draw nodes
      nodes.forEach((node) => {
        ctx.fillStyle = node.color
        ctx.beginPath()
        ctx.arc(node.x, node.y, phase >= 1 ? 4 : 6, 0, Math.PI * 2)
        ctx.fill()

        // Add glow effect
        ctx.shadowColor = node.color
        ctx.shadowBlur = 10
        ctx.fill()
        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => window.removeEventListener("resize", resize)
  }, [phase])

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0" />
}

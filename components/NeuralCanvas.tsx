'use client'
import { useEffect, useRef } from 'react'

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf: number
    let W = 0, H = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      W = rect.width
      H = rect.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const N = 55
    const LINK_DIST = 130
    const [r, g, b] = [173, 198, 255]

    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * (W || window.innerWidth),
      y: Math.random() * (H || window.innerHeight),
      vx: (Math.random() - 0.5) * 0.44,
      vy: (Math.random() - 0.5) * 0.44,
      radius: Math.random() * 1.4 + 0.6,
    }))

    type Pulse = { fi: number; ti: number; t: number; s: number }
    const pulses: Pulse[] = []
    let lastPulse = 0

    const frame = (ts: number) => {
      ctx.clearRect(0, 0, W, H)

      if (ts - lastPulse > 480) {
        lastPulse = ts
        const fi = (Math.random() * N) | 0
        let ti = (Math.random() * N) | 0
        while (ti === fi) ti = (Math.random() * N) | 0
        pulses.push({ fi, ti, t: 0, s: 0.005 + Math.random() * 0.007 })
      }

      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > W) n.vx *= -1
        if (n.y < 0 || n.y > H) n.vy *= -1
      }

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK_DIST) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - d / LINK_DIST) * 0.09})`
            ctx.lineWidth = 0.65
            ctx.stroke()
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.t += p.s
        if (p.t > 1) { pulses.splice(i, 1); continue }
        const fn = nodes[p.fi], tn = nodes[p.ti]
        const px = fn.x + (tn.x - fn.x) * p.t
        const py = fn.y + (tn.y - fn.y) * p.t
        const fade = Math.sin(p.t * Math.PI)
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 8)
        grad.addColorStop(0, `rgba(${r},${g},${b},${0.88 * fade})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.beginPath()
        ctx.arc(px, py, 8, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }

      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},0.38)`
        ctx.fill()
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.48 }}
    />
  )
}

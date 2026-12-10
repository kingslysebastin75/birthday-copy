import { useEffect, useRef } from 'react'
import { fxState } from '../../lib/fx'

/**
 * Full-screen canvas layer of floating, twinkling particles.
 * Reads global intensity (fxState.intensity) each frame — no re-renders needed.
 */
export default function ParticleField({ density = 1 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let w = 0
    let h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = []
    let intensity = 1
    const unsub = fxState.subscribe((v) => (intensity = v))

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      spawn()
    }

    const spawn = () => {
      const count = Math.min(Math.floor((w * h) / 16000 * density), 220)
      particles = Array.from({ length: count }, () => spawnOne(true))
    }

    const spawnOne = (anywhere) => {
      const star = Math.random() < 0.62
      return {
        x: anywhere ? Math.random() * w : Math.random() < 0.5 ? -10 : w + 10,
        y: anywhere ? Math.random() * h : Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: star ? 0.6 + Math.random() * 1.6 : 1 + Math.random() * 2.8,
        hue: star
          ? Math.random() < 0.7 ? 'violet' : Math.random() < 0.5 ? 'gold' : 'pink'
          : Math.random() < 0.7 ? 'pink' : 'violet',
        a: 0.35 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random(),
        isStar: star,
      }
    }

    const colorFor = (t) => {
      if (t === 'violet') return 'rgba(167,139,250,'
      if (t === 'pink') return 'rgba(244,114,182,'
      return 'rgba(233,196,106,'
    }

    const step = (t) => {
      ctx.clearRect(0, 0, w, h)
      const boost = 1 + (intensity - 1) * 2.2
      for (const p of particles) {
        p.x += p.vx * p.speed * boost
        p.y += p.vy * p.speed * boost
        if (p.x < -20) p.x = w + 18
        if (p.x > w + 20) p.x = -18
        if (p.y < -20) p.y = h + 18
        if (p.y > h + 20) p.y = -18

        const tw = p.isStar
          ? 0.45 + 0.55 * Math.abs(Math.sin(t / 900 * p.speed + p.phase)) + (intensity - 1) * 0.3
          : 0.5 + 0.5 * Math.abs(Math.sin(t / 1400 + p.phase))

        const alpha = Math.min(1, p.a * tw + (intensity - 1) * 0.25)
        ctx.beginPath()
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        grad.addColorStop(0, `${colorFor(p.hue)}${alpha})`)
        grad.addColorStop(1, `${colorFor(p.hue)}0)`)
        ctx.fillStyle = grad
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
        ctx.fill()

        if (p.isStar && intensity > 1.4) {
          ctx.fillStyle = 'rgba(255,255,255,0.85)'
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(step)
    }

    window.addEventListener('resize', resize)
    resize()
    if (!reduced) {
      raf = requestAnimationFrame(step)
    } else {
      ctx.clearRect(0, 0, w, h)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      unsub()
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}
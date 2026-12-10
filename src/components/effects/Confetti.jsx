import { useEffect, useRef } from 'react'
import { fx } from '../../lib/fx'

const COLORS = ['#a78bfa', '#c084fc', '#f472b6', '#f9a8d4', '#e9c46a', '#f5d792', '#ffffff']

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const RGB = COLORS.map(hexToRgb)

/**
 * Fixed canvas that spawns confetti bursts whenever fx.burst() is called.
 * mode: 'cannon' | 'fountain' | 'shower'
 */
export default function Confetti({ mode = 'cannon', z = 40 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1
    let pieces = []

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const spawnPiece = (origin) => {
      const color = RGB[Math.floor(Math.random() * RGB.length)]
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.2
      const speed = 7 + Math.random() * 9
      const size = 5 + Math.random() * 8
      return {
        x: origin.x + (Math.random() - 0.5) * 50,
        y: origin.y,
        vx: Math.cos(angle) * speed * (0.6 + Math.random()),
        vy: Math.sin(angle) * speed,
        g: 0.16 + Math.random() * 0.12,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        w: size,
        h: size * (0.4 + Math.random() * 1.2),
        color,
        shape: Math.random(),
        life: 1,
        decay: 0.006 + Math.random() * 0.008,
      }
    }

    const burst = (opts = {}) => {
      const count = opts.count ?? 140
      const origin = opts.origin
      const isFountain = opts.mode === 'fountain' || mode === 'fountain'
      const isShower = opts.mode === 'shower' || mode === 'shower'

      let px, py
      if (origin) {
        px = origin.x
        py = origin.y
      } else if (isFountain) {
        px = w / 2
        py = h + 10
      } else if (isShower) {
        px = w / 2
        py = -10
      } else {
        px = w / 2
        py = h * 0.5
      }

      for (let i = 0; i < count; i++) {
        const c = isFountain
          ? { x: px + (Math.random() - 0.5) * 0.6, y: py }
          : { x: px + (Math.random() - 0.5) * (isShower ? w * 0.7 : 160), y: py }
        const p = spawnPiece(c)
        if (isFountain) {
          p.vx = (Math.random() - 0.5) * 9
          p.vy = -(6 + Math.random() * 9)
          p.g = 0.14
        } else if (isShower) {
          p.vx = (Math.random() - 0.5) * 6
          p.vy = 3 + Math.random() * 6
          p.g = 0.05
        }
        pieces.push(p)
      }
      if (pieces.length > 900) pieces.splice(0, pieces.length - 900)
    }

    const unsub = fx.on((opts) => burst(opts))

    const step = () => {
      ctx.clearRect(0, 0, w, h)
      pieces = pieces.filter((p) => p.life > 0)
      for (const p of pieces) {
        p.vy += p.g
        p.vx *= 0.985
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        p.life -= p.decay

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = `rgb(${p.color[0]},${p.color[1]},${p.color[2]})`
        if (p.shape > 0.6) {
          ctx.beginPath()
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.shape > 0.3) {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 4, p.w, p.h / 2)
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      unsub()
    }
  }, [mode])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40"
      style={{ zIndex: z }}
      aria-hidden="true"
    />
  )
}
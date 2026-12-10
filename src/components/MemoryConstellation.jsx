import { AnimatePresence, motion } from 'framer-motion'
import { Star, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CONSTELLATION, SECRETS, STORAGE_KEYS } from '../lib/content'
import { fx } from '../lib/fx'

function readExtras() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.memories) || '[]')
  } catch {
    return []
  }
}

const STARS = Array.from({ length: 190 }, () => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 0.6 + Math.random() * 1.8,
  delay: Math.random() * 6,
  dur: 3 + Math.random() * 6,
  bright: Math.random() < 0.12,
}))

function Starfield() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`twinkle absolute rounded-full bg-violet-100 ${s.bright ? 'drop-shadow-[0_0_6px_rgba(233,196,106,0.9)]' : ''}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.bright ? 0.9 : 0.4,
            background: s.bright ? '#f5d792' : undefined,
            '--tw': `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

const POSITIONS = [
  { x: 18, y: 30 }, { x: 50, y: 10 }, { x: 82, y: 28 }, { x: 22, y: 62 },
  { x: 78, y: 64 }, { x: 50, y: 86 }, { x: 12, y: 74 }, { x: 88, y: 82 },
]
const SECRET_POS = { x: 40, y: 47 }

function Connectors({ points }) {
  const segs = [[0, 1], [1, 2], [0, 3], [2, 4], [3, 5], [4, 5], [1, 5]]
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="memLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {segs.map(([a, b]) => (
        <motion.line
          key={`${a}-${b}`}
          x1={POSITIONS[a].x} y1={POSITIONS[a].y} x2={POSITIONS[b].x} y2={POSITIONS[b].y}
          stroke="url(#memLine)"
          strokeWidth="0.14"
          strokeDasharray="0.5 0.9"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.6 }}
        />
      ))}
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x} cy={p.y} r="2.6"
          fill="none"
          stroke="rgba(233,196,106,0.16)"
          strokeWidth="0.12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4 + i * 0.08 }}
        />
      ))}
    </svg>
  )
}

export default function MemoryConstellation() {
  const [active, setActive] = useState(null)
  const [extras, setExtras] = useState(() => readExtras())
  const [secretFound, setSecretFound] = useState(
    () => (typeof localStorage !== 'undefined' && localStorage.getItem('raji:secret-star') === '1') || false
  )

  useEffect(() => {
    return fx.onMemories(() => setExtras(readExtras()))
  }, [])

  const openSecret = (s) => {
    setActive({ title: CONSTELLATION.secretStar.title, body: s.body })
    setSecretFound(true)
    try {
      localStorage.setItem('raji:secret-star', '1')
    } catch {
      /* noop */
    }
    fx.burst({ count: 90, mode: 'fountain' })
  }

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden px-6 py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(130% 100% at 50% 0%, #0b0720 0%, #06030b 70%)' }}
      />
      <Starfield />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-gold-soft/70 sm:text-sm"
        >
          tap a star
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold leading-tight sm:text-5xl"
        >
          <span className="text-aurora-gold">{CONSTELLATION.title}</span>
          <span className="mt-3 block text-base font-light text-violet-200/70 sm:text-xl">
            {CONSTELLATION.subtitle}
          </span>
        </motion.h2>
      </div>

      <div className="relative z-10 mx-auto mt-4 h-[150vh] w-full max-w-4xl sm:h-[135vh]">
        <Connectors points={[...POSITIONS, ...(extras.length ? extras.slice(0, 2).map(() => SECRET_POS) : [])]} />

        {CONSTELLATION.stars.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => setActive(s)}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.1 }}
            className="absolute -ml-7 -mt-7 flex cursor-pointer flex-col items-center sm:-ml-8 sm:-mt-8"
            style={{ left: `${POSITIONS[i].x}%`, top: `${POSITIONS[i].y}%` }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
          >
            <div
              className="twinkle grid h-14 w-14 place-items-center rounded-full ring-1 ring-violet-300/30 sm:h-16 sm:w-16"
              style={{ '--tw': `${2.6 + (i % 3)}s`, background: 'radial-gradient(circle at 30% 30%, rgba(233,196,106,0.32), rgba(124,58,237,0.24) 60%, transparent)', boxShadow: '0 0 26px -2px rgba(167,139,250,0.65), 0 0 60px -10px rgba(233,196,106,0.3)' }}
            >
              <Star className="h-6 w-6 fill-violet-200 text-violet-100 sm:h-7 sm:w-7" />
            </div>
            <span className="mt-2 max-w-[130px] text-center text-[10px] leading-tight text-violet-200/60 sm:text-xs">
              {s.title}
            </span>
          </motion.button>
        ))}

        {/* hidden secret star — appears once found */}
        <motion.button
          onClick={() => openSecret(SECRETS.starMessage)}
          initial={{ opacity: secretFound ? 1 : 0.14, scale: 0.7 }}
          whileInView={{ opacity: secretFound ? 1 : 0.14, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute -ml-7 -mt-7 flex flex-col items-center sm:-ml-8 sm:-mt-8"
          style={{ left: `${SECRET_POS.x}%`, top: `${SECRET_POS.y}%` }}
          whileHover={{ scale: 1.2 }}>
          <div
            className="twinkle grid h-10 w-10 place-items-center rounded-full ring-1 ring-gold/40 sm:h-12 sm:w-12"
            style={{ '--tw': '3.8s', background: 'radial-gradient(circle at 35% 35%, rgba(245,215,146,0.5), rgba(233,196,106,0.2) 65%, transparent)', boxShadow: '0 0 26px -2px rgba(233,196,106,0.7)' }}
          >
            <Star className="h-5 w-5 fill-gold-soft text-gold-soft sm:h-6 sm:w-6" />
          </div>
        </motion.button>

        {extras.slice(0, 3).map((m, i) => (
          <motion.button
            key={`extra-${i}`}
            onClick={() => setActive(m)}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.7 }}
            className="absolute -ml-6 -mt-6 flex cursor-pointer flex-col items-center"
            style={{ left: `${40 + i * 18}%`, top: `${58 + i % 2 * 20}%` }}
            whileHover={{ scale: 1.15 }}
          >
            <div
              className="twinkle grid h-11 w-11 place-items-center rounded-full ring-1 ring-pink-300/40 sm:h-13 sm:w-13"
              style={{ '--tw': '3s', background: 'radial-gradient(circle at 30% 30%, rgba(244,114,182,0.35), rgba(124,58,237,0.2) 60%, transparent)', boxShadow: '0 0 24px -2px rgba(244,114,182,0.7)' }}
            >
              <Star className="h-5 w-5 fill-pink-200 text-pink-100" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setActive(null)} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="glass-strong relative z-10 w-full max-w-md rounded-3xl p-8"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-violet-200/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-600/30 to-pink-600/30 ring-1 ring-white/15">
                <Star className="h-7 w-7 fill-violet-200 text-violet-100" />
              </div>
              <h3 className="font-display text-2xl font-bold text-violet-50">{active.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-violet-200/80">{active.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
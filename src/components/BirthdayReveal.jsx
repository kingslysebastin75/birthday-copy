import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { fx, fxState } from '../lib/fx'
import { HER_NAME, REVEAL2 } from '../lib/content'
import Balloons from './effects/Balloons'
import LightRays from './effects/LightRays'

export default function BirthdayReveal() {
  const [revealed, setRevealed] = useState(false)
  const firedRef = useRef(false)

  useEffect(() => {
    if (!revealed || firedRef.current) return
    firedRef.current = true
    fxState.setIntensity(3)
    const timers = []
    timers.push(setTimeout(() => fx.burst({ mode: 'shower', count: 240 }), 250))
    timers.push(setTimeout(() => { fx.burst({ count: 200 }); fx.burst({ mode: 'fountain', count: 130 }) }, 1000))
    timers.push(setTimeout(() => fx.burst({ mode: 'shower', count: 160 }), 1900))
    timers.push(setTimeout(() => fxState.setIntensity(1), 14000))
    return () => timers.forEach(clearTimeout)
  }, [revealed])

  const extraBoom = () => {
    fx.burst({ count: 120, mode: 'shower' })
  }

  return (
    <section
      className="relative flex min-h-[145vh] flex-col items-center justify-center overflow-hidden px-6 py-32"
      style={{ background: 'radial-gradient(120% 90% at 50% 55%, #0a0515 0%, #020109 72%)' }}
    >
      <LightRays intensity={1} />
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="orb orb-purple absolute -top-[8%] left-1/2 h-[70vh] w-[85vw] -translate-x-1/2" />
        <div className="orb orb-gold absolute bottom-[-8%] right-[-8%] h-[45vh] w-[45vw]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {REVEAL2.lines.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-25%' }}
            transition={{ delay: i * 0.8, duration: 1.3 }}
            className="mb-4 font-display text-2xl font-light tracking-wide text-white/80 sm:text-4xl"
          >
            {line}
          </motion.p>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.55, filter: 'blur(26px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.7, ease: 'easeOut' }}
          onViewportEnter={() => setRevealed(true)}
          className="mt-16 flex flex-col items-center"
        >
          <motion.h2
            onDoubleClick={extraBoom}
            className="cursor-pointer select-none font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-8xl md:text-9xl"
            style={{ textShadow: '0 0 34px rgba(217,70,239,0.6), 0 0 100px rgba(124,58,237,0.5)' }}
          >
            <span className="text-aurora-gold">HAPPY BIRTHDAY</span>
          </motion.h2>
          <motion.h2
            onDoubleClick={extraBoom}
            initial={{ opacity: 0, scale: 1.3 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
            className="mt-6 cursor-pointer select-none font-display text-4xl font-black tracking-[0.25em] text-white sm:text-7xl md:text-8xl"
            style={{ textShadow: '0 0 30px rgba(233,196,106,0.5)' }}
          >
            {HER_NAME} 🎂
          </motion.h2>
        </motion.div>
      </div>

      <Balloons />
    </section>
  )
}
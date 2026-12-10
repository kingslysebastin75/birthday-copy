import { motion } from 'framer-motion'
import { fx } from '../lib/fx'
import { HER_NAME, REVEAL } from '../lib/content'
import LightRays from './effects/LightRays'

export default function CinematicReveal() {
  const boom = () => {
    fx.burst({ count: 180, mode: 'shower' })
    fx.burst({ count: 140, origin: { x: window.innerWidth / 2, y: window.innerHeight * 0.4 } })
  }

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28"
      style={{ background: 'radial-gradient(120% 90% at 50% 42%, #0a0517 0%, #030208 70%)' }}
    >
      {/* heartbeat glow */}
      <div
        className="heartbeat pointer-events-none absolute h-[80vmin] w-[80vmin] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.22), rgba(217,70,239,0.08) 45%, transparent 68%)',
          transform: 'translate(-50%,-50%)',
          left: '50%',
          top: '50%',
        }}
      />

      <LightRays intensity={0.8} />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        {REVEAL.lines.map((text, i) => (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ delay: i * 0.85, duration: 1.3, ease: 'easeOut' }}
            className="mb-4 text-lg font-light leading-relaxed tracking-wide text-violet-100/85 sm:text-2xl"
          >
            {text}
          </motion.p>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.55, filter: 'blur(22px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ delay: 2.6, duration: 1.7, ease: 'easeOut' }}
          className="relative mt-12 flex flex-col items-center"
        >
          <motion.h2
            onDoubleClick={boom}
            className="text-glow cursor-pointer select-none font-display text-5xl font-black tracking-[0.12em] sm:text-7xl md:text-8xl"
            style={{ textShadow: '0 0 30px rgba(217,70,239,0.55), 0 0 90px rgba(124,58,237,0.45)' }}
            title="don't double-click me 👀"
          >
            <span className="text-aurora">{HER_NAME}</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            animate={{ boxShadow: ['0 0 26px -8px rgba(244,114,182,0.45)', '0 0 60px 0 rgba(244,114,182,0.35)', '0 0 26px -8px rgba(244,114,182,0.45)'] }}
            transition={{
              opacity: { delay: 3.9, duration: 1.3 },
              boxShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="glass mt-10 rounded-full px-7 py-3"
          >
            <p className="font-display text-lg font-semibold text-pink-100 sm:text-2xl">{REVEAL.sub}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
import { motion } from 'framer-motion'
import { PROMISE } from '../lib/content'
import LightRays from './effects/LightRays'

export default function FriendshipPromise() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28"
      style={{ background: 'radial-gradient(120% 90% at 50% 50%, #0b0620 0%, #050211 70%)' }}
    >
      <LightRays intensity={0.7} />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.18), transparent 65%)' }} />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="mb-10 text-xs font-medium uppercase tracking-[0.5em] text-pink-300/70 sm:text-sm"
        >
          from me to you
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 1 }}
          className="font-display text-4xl font-black sm:text-6xl"
        >
          <span className="text-aurora-gold">{PROMISE.title}</span>
        </motion.h2>

        <div className="mt-12 space-y-5">
          {PROMISE.lines.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: i * 0.7, duration: 1.2, ease: 'easeOut' }}
              className="text-xl font-light leading-relaxed text-violet-100/90 sm:text-3xl"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          animate={{ boxShadow: ['0 0 30px -10px rgba(244,114,182,0.5)', '0 0 70px 0 rgba(244,114,182,0.4)', '0 0 30px -10px rgba(244,114,182,0.5)'] }}
          transition={{
            opacity: { delay: 3.2, duration: 1.2 },
            scale: { delay: 3.2, duration: 1.2 },
            boxShadow: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="glass mt-14 rounded-2xl px-8 py-5"
        >
          <p className="font-display text-xl font-bold text-pink-100 sm:text-3xl">{PROMISE.final}</p>
        </motion.div>
      </div>
    </section>
  )
}
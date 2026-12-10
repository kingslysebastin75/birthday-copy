import { motion } from 'framer-motion'
import { CalendarClock } from 'lucide-react'
import { FUTURE } from '../lib/content'
import Orbs from './ui/Orbs'

export default function FutureMemories() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28">
      <Orbs which={['a', 'c']} />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.4em] text-violet-300/60 sm:text-sm"
        >
          <CalendarClock className="h-4 w-4" /> already planned
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold sm:text-5xl"
        >
          <span className="text-aurora">{FUTURE.title}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-3 text-violet-200/70"
        >
          {FUTURE.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1.1 }}
          className="glass mt-14 rounded-3xl p-7 sm:p-10"
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {FUTURE.years.map((y, i) => (
              <motion.div
                key={y.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.8 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center transition hover:border-white/20"
                style={{ boxShadow: `0 0 40px -18px ${y.accent}`, borderColor: `rgba(255,255,255,${0.08})` }}
              >
                <p className="font-display text-3xl font-black" style={{ color: y.accent, textShadow: `0 0 24px ${y.accent}55` }}>
                  {y.year}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-violet-200/75 sm:text-sm">{y.note}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-7 text-xs uppercase tracking-[0.3em] text-violet-300/40">
            more pages of us, already in the calendar
          </p>
        </motion.div>
      </div>
    </section>
  )
}
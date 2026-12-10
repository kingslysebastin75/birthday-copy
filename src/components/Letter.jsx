import { AnimatePresence, motion } from 'framer-motion'
import { MailOpen, X } from 'lucide-react'
import { useState } from 'react'
import GradientButton from './ui/GradientButton'
import Orbs from './ui/Orbs'
import { LETTER } from '../lib/content'

const PHASE = ['closed', 'opening', 'paper', 'read']

function Envelope({ phase }) {
  const isOpen = phase !== 'closed'
  const isRead = phase === 'read'

  return (
    <div className="relative h-52 w-80 sm:h-56 sm:w-96" style={{ perspective: 1000 }}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-900 via-fuchsia-900 to-violet-950 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]" />

      {/* paper */}
      <motion.div
        className="absolute left-1/2 top-3 z-10 w-[74%] -translate-x-1/2 rounded-lg bg-[#fdf3e0] shadow-xl"
        style={{ height: '84%', backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 26px, rgba(124,58,237,0.10) 27px)' }}
        animate={{ y: !isRead && isOpen ? -140 : 0, opacity: isRead ? 0 : 1, rotate: isOpen ? -2 : 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="px-7 py-8">
          <p className="font-hand text-xl text-violet-900" style={{ lineHeight: '1.9' }}>{LETTER.to.slice(0, 140)}</p>
          <div className="mt-3 h-1 w-20 rounded-full bg-fuchsia-500/30" />
          <div className="mt-4 space-y-3">
            <div className="h-1.5 w-full rounded-full bg-violet-800/25" />
            <div className="h-1.5 w-[92%] rounded-full bg-violet-800/25" />
            <div className="h-1.5 w-[80%] rounded-full bg-violet-800/25" />
          </div>
        </div>
      </motion.div>

      {/* front pocket */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[47%] rounded-b-2xl bg-gradient-to-br from-violet-800 to-fuchsia-900">
        <div className="absolute inset-0 rounded-b-2xl" style={{ background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)' }} />
      </div>
      <div className="absolute bottom-0 left-0 z-20 h-[47%] w-[58%] rounded-bl-2xl" style={{ boxShadow: 'inset 0 12px 24px -12px rgba(0,0,0,0.5)' }} />

      {/* flap */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[62%] origin-top"
        style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', backfaceVisibility: 'hidden' }}
        animate={{ rotateX: isOpen ? -175 : 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      >
        <div className="h-full w-full bg-gradient-to-b from-violet-700 via-violet-800 to-fuchsia-900" />
      </motion.div>
    </div>
  )
}

export default function Letter() {
  const [phase, setPhase] = useState(PHASE[0])

  const open = () => {
    if (phase !== 'closed') return
    setPhase('opening')
    setTimeout(() => setPhase('paper'), 850)
    setTimeout(() => setPhase('read'), 1900)
  }
  const close = () => setPhase('closed')

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32">
      <Orbs which={['c', 'b']} />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-violet-300/70 sm:text-sm"
        >
          {LETTER.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold sm:text-5xl"
        >
          <span className="text-aurora">{LETTER.title}</span>
        </motion.h2>

        <div className="mt-14">
          <Envelope phase={phase} />
        </div>

        <AnimatePresence>
          {phase === 'closed' ? (
            <motion.div key="btn" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="mt-10">
              <GradientButton onClick={open}>
                <MailOpen className="h-4 w-4" />
                {LETTER.button}
              </GradientButton>
            </motion.div>
          ) : phase === 'read' ? (
            <motion.div key="readbtn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10">
              <button onClick={close} className="cursor-pointer text-sm text-violet-300/70 underline-offset-4 transition hover:text-pink-200 hover:underline">
                fold it back
              </button>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-sm text-violet-300/60">
              opening…
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* full letter */}
      <AnimatePresence>
        {phase === 'read' && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto p-4 sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={close} />
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.92, rotate: -3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              className="relative z-10 my-auto w-full max-w-2xl rounded-3xl border border-gold/25 bg-[#12101e]/95 p-8 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:p-12"
            >
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-40" style={{ background: 'radial-gradient(120% 80% at 50% 0%, rgba(124,58,237,0.18), transparent 60%)' }} />
              <button onClick={close} className="absolute top-4 right-4 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-violet-200/70 transition hover:bg-white/10 hover:text-white" aria-label="Close letter">
                <X className="h-5 w-5" />
              </button>

              <div className="relative">
                <MailOpen className="mb-6 h-7 w-7 text-gold-soft" />
                <p className="font-hand text-3xl leading-snug text-gold-soft sm:text-4xl">{LETTER.to}</p>
                <div className="my-6 h-px w-28 bg-gradient-to-r from-gold/60 to-transparent" />
                <div className="space-y-5">
                  {LETTER.paragraphs.map((p, i) => (
                    <motion.p
                      key={`${i}-${p.slice(0, 8)}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.14, duration: 0.7 }}
                      className="font-hand text-2xl leading-relaxed text-violet-100/90 sm:text-3xl"
                    >
                      {p}
                    </motion.p>
                  ))}
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + LETTER.paragraphs.length * 0.14 }}
                  className="mt-8 text-right font-hand text-2xl text-pink-200 sm:text-3xl"
                >
                  {LETTER.sign}
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Fingerprint, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { PERSONALITY, STORAGE_KEYS } from '../lib/content'
import Orbs from './ui/Orbs'

export default function PersonalityCheck() {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [feedback, setFeedback] = useState('')
  const done = idx >= PERSONALITY.questions.length

  const pick = (i) => {
    if (picked !== null) return
    const q = PERSONALITY.questions[idx]
    const isYes = i === 0
    setPicked(i)
    setFeedback(isYes ? q.yes : q.no)
    setTimeout(() => {
      if (idx + 1 === PERSONALITY.questions.length) {
        setIdx(idx + 1)
        setTimeout(() => {
          try {
            localStorage.setItem(STORAGE_KEYS.personality, '1')
          } catch {
            /* noop */
          }
        }, 1000)
      } else {
        setIdx(idx + 1)
      }
      setPicked(null)
      setFeedback('')
    }, 1700)
  }

  const current = PERSONALITY.questions[idx]

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28">
      <Orbs which={['b', 'a']} />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.4em] text-pink-300/70 sm:text-sm"
        >
          <Fingerprint className="h-4 w-4" /> personality check
        </motion.p>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={`q-${idx}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-full"
            >
              <h2 className="font-display text-2xl font-bold leading-snug sm:text-4xl">
                <span className="text-aurora">{idx === 0 ? PERSONALITY.title : current.q}</span>
              </h2>
              {idx === 0 && (
                <p className="mt-3 text-base text-violet-200/70 sm:text-lg">{PERSONALITY.subtitle}</p>
              )}

              <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
                {PERSONALITY.questions.map((q, i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 rounded-full"
                    initial={false}
                    animate={{
                      width: i < idx ? 18 : 6,
                      backgroundColor: i < idx ? '#f472b6' : 'rgba(255,255,255,0.18)',
                    }}
                    transition={{ duration: 0.4 }}
                  />
                ))}
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {current.options.map((opt, i) => {
                  const state =
                    picked === null ? 'idle' : i === 0 ? 'yes' : i === picked ? 'no' : 'mut'
                  return (
                    <motion.button
                      key={opt}
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      whileHover={picked === null ? { scale: 1.04, y: -3 } : {}}
                      whileTap={picked === null ? { scale: 0.96 } : {}}
                      className={`glass cursor-pointer rounded-2xl px-5 py-4 text-left text-sm font-medium text-violet-100 transition sm:text-base ${
                        state === 'yes'
                          ? 'border-emerald-300/60 text-emerald-200 shadow-[0_0_30px_-6px_rgba(110,231,183,0.5)]'
                          : state === 'no'
                            ? 'border-red-400/50 text-red-300/80 line-through opacity-50'
                            : state === 'mut'
                              ? 'opacity-40'
                              : 'hover:border-violet-300/40'
                      }`}
                    >
                      {opt}
                    </motion.button>
                  )
                })}
              </div>

              <AnimatePresence>
                {picked !== null && (
                  <motion.p
                    key={feedback}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 text-base italic text-pink-200 sm:text-lg"
                  >
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ boxShadow: ['0 0 30px -8px rgba(52,211,153,0.4)', '0 0 70px 0 rgba(52,211,153,0.35)', '0 0 30px -8px rgba(52,211,153,0.4)'] }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="glass mx-auto grid h-20 w-20 place-items-center rounded-full border-emerald-300/40"
              >
                <Check className="h-9 w-9 text-emerald-300" strokeWidth={2.5} />
              </motion.div>
              <h2 className="mt-8 font-display text-3xl font-bold sm:text-5xl">
                <span className="text-aurora">{PERSONALITY.confirmed}</span>
              </h2>
              <motion.div
                className="mt-4 flex items-center gap-2 text-violet-200/70"
                transition={{ opacity: { duration: 1, delay: 0.5 } }}
              >
                <Sparkles className="h-4 w-4 text-gold-soft" />
                <p className="text-sm sm:text-base">the real Methini Rai. officially. welcome in.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
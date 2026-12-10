import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import { Gamepad2, PartyPopper, Trophy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { QUIZ, STORAGE_KEYS } from '../lib/content'
import { fx, fxState } from '../lib/fx'
import Orbs from './ui/Orbs'

function useCountUp(target, run) {
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => Math.round(v))
  useEffect(() => {
    if (!run) return
    mv.set(0)
    const controls = mv.animate(target, { duration: 2.2, ease: 'easeOut' })
    return () => controls.stop()
  }, [run, target, mv])
  return text
}

function ScoreScreen({ score }) {
  const display = useCountUp(score, true)

  useEffect(() => {
    if (score >= 100) {
      fxState.setIntensity(2.2)
      fx.burst({ count: 150, mode: 'shower' })
      const t = setTimeout(() => fxState.setIntensity(1), 4500)
      return () => clearTimeout(t)
    }
    try {
      localStorage.setItem(STORAGE_KEYS.bestfriend, '1')
    } catch {
      /* noop */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col items-center text-center"
    >
      <motion.div
        animate={{ rotate: [0, -6, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-violet-600 to-pink-600 shadow-[0_0_50px_-6px_rgba(236,72,153,0.6)]"
      >
        <Trophy className="h-9 w-9 text-gold-soft" />
      </motion.div>

      <p className="mt-10 font-display text-4xl font-black tracking-tight sm:text-6xl">
        <span className="text-aurora-gold">BEST FRIEND SCORE</span>
      </p>
      <p className="mt-2 flex items-end gap-1 font-display text-6xl font-black sm:text-8xl">
        <motion.span className="text-aurora">{display}</motion.span>
        <span className="mb-2 text-2xl text-violet-200/70 sm:mb-3 sm:text-3xl">%</span>
      </p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="mt-8 flex items-center gap-2 text-lg text-pink-200 sm:text-xl"
      >
        <PartyPopper className="h-5 w-5" /> {QUIZ.passed}
      </motion.p>
    </motion.div>
  )
}

export default function BestFriendQuiz() {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [finished, setFinished] = useState(false)

  const q = QUIZ.questions[idx]
  const isCorrect = (i) => i === q.answer

  const pick = (i) => {
    if (picked !== null) return
    setPicked(i)
    if (isCorrect(i)) {
      setTimeout(() => next(true), 1600)
    } else {
      setTimeout(() => next(false), 1600)
    }
  }

  const next = (wasCorrect) => {
    setPicked(null)
    if (wasCorrect) {
      fx.burst({ count: 60, mode: 'fountain' })
    }
    if (idx + 1 >= QUIZ.questions.length) {
      setFinished(true)
    } else {
      setIdx(idx + 1)
    }
  }

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28"
      style={{ background: 'radial-gradient(120% 90% at 50% 45%, #0b0620 0%, #050211 70%)' }}
    >
      <Orbs which={['c', 'a']} />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.4em] text-gold-soft/70 sm:text-sm"
        >
          <Gamepad2 className="h-4 w-4" /> mini game
        </motion.p>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={`q-${idx}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <h2 className="font-display text-2xl font-bold leading-snug sm:text-4xl">
                <span className="text-aurora">{QUIZ.title}</span>
              </h2>
              <p className="mt-5 font-display text-lg text-violet-100/90 sm:text-2xl">{QUIZ.prompt}</p>
              <p className="mt-1 text-xl sm:text-2xl">“{q.event}”</p>

              <div className="mt-8 grid gap-3">
                {q.options.map((opt, i) => {
                  const state = picked === null ? 'idle' : isCorrect(i) ? 'yes' : i === picked ? 'no' : 'mut'
                  return (
                    <motion.button
                      key={opt}
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                      whileHover={picked === null ? { scale: 1.03, x: 8 } : {}}
                      whileTap={picked === null ? { scale: 0.97 } : {}}
                      className={`glass cursor-pointer rounded-2xl px-5 py-4 text-left text-sm font-medium text-violet-100 transition sm:text-base ${
                        state === 'yes'
                          ? 'border-emerald-300/60 text-emerald-200 shadow-[0_0_30px_-6px_rgba(110,231,183,0.5)]'
                          : state === 'no'
                            ? 'border-red-400/50 text-red-300/80 opacity-50'
                            : state === 'mut'
                              ? 'opacity-35'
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
                    key={picked}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 text-base italic text-pink-200 sm:text-lg"
                  >
                    {isCorrect(picked) ? q.great : q.oops}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <ScoreScreen key="score" score={100} />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
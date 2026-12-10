import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import Typewriter from './ui/Typewriter'
import GradientButton from './ui/GradientButton'
import { INTRO } from '../lib/content'
import { fx, fxState } from '../lib/fx'

export default function Intro({ onEnter }) {
  const [phase, setPhase] = useState('dot') // dot -> typing -> ready -> enter
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setPhase('typing'), 2600)
    return () => clearTimeout(t)
  }, [])

  const enter = () => {
    setLeaving(true)
    fxState.setIntensity(2.6)
    fx.burst({ count: 260, origin: { x: window.innerWidth / 2, y: window.innerHeight / 2 } })
    fx.burst({ count: 160, mode: 'fountain' })
    
    // Start background music on user gesture
    try {
      window.dispatchEvent(new CustomEvent('start-birthday-music'))
      if (typeof window.startBackgroundMusic === 'function') {
        window.startBackgroundMusic()
      }
    } catch (e) {
      console.log('Audio start error:', e)
    }
    
    setTimeout(() => {
      fx.burst({ count: 120, mode: 'shower' })
      fxState.setIntensity(1)
    }, 700)
    setTimeout(onEnter, 1000)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: '#030208' }}
      animate={leaving ? { opacity: 0, scale: 1.12, filter: 'blur(14px)' } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.95, ease: 'easeInOut' }}
    >
      {/* expanding dot */}
      <AnimatePresence>
        {phase === 'dot' && (
          <motion.div
            className="absolute h-3 w-3 rounded-full"
            style={{ background: 'radial-gradient(circle, #ede9fe 0%, #a78bfa 45%, rgba(124,58,237,0.35) 80%, transparent 100%)', boxShadow: '0 0 40px 8px rgba(167,139,250,0.7)' }}
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: [1, 1.15, 1], opacity: [1, 0.8, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>

      {/* light field aura */}
      <motion.div
        className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full"
        initial={{ scale: 0.1, opacity: 0 }}
        animate={{ scale: 1.6, opacity: 0.55 }}
        transition={{ duration: 3.2, ease: 'easeOut' }}
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.16) 0%, rgba(217,70,239,0.06) 45%, transparent 70%)' }}
      />

      <AnimatePresence mode="wait">
        {phase === 'typing' && (
          <motion.div
            key="text"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative z-10 w-full max-w-2xl text-center"
          >
            <Typewriter
              lines={INTRO.lines}
              speed={42}
              hold={1250}
              start
              onDone={() => {
                setTimeout(() => setPhase('ready'), 400)
              }}
              className="text-center"
              lineClassName="block text-lg sm:text-3xl font-light tracking-wide leading-relaxed text-violet-100/90 mt-2 first:mt-0 sm:mt-3"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'ready' && !leaving && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative z-10 mt-12 flex flex-col items-center gap-3"
          >
            <GradientButton onClick={enter}>
              {INTRO.buttonLabel}
              <ArrowRight className="h-4 w-4" />
            </GradientButton>
            <p className="text-[11px] uppercase tracking-[0.3em] text-violet-300/50 sm:text-xs">
              {INTRO.note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
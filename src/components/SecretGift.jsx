import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { fx, fxState } from '../lib/fx'
import { GIFT } from '../lib/content'
import GradientButton from './ui/GradientButton'
import LightRays from './effects/LightRays'

export default function SecretGift() {
  const [open, setOpen] = useState(false)
  const [held, setHeld] = useState(false)
  const holdTimer = useRef(null)

  const startHold = () => {
    if (open) return
    holdTimer.current = setTimeout(() => {
      setHeld(true)
      fx.burst({ count: 60, origin: { x: window.innerWidth / 2, y: window.innerHeight * 0.55 } })
      fx.toast('the box glowed gold… it knew you were special ✨')
    }, 2000)
  }
  const cancelHold = () => clearTimeout(holdTimer.current)

  const openGift = () => {
    if (open) return
    clearTimeout(holdTimer.current)
    setOpen(true)
    fxState.setIntensity(2.4)
    setTimeout(() => {
      fx.burst({ mode: 'fountain', count: 180 })
      fx.burst({ count: 140 })
    }, 320)
    setTimeout(() => fxState.setIntensity(1.1), 6000)
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32">
      <LightRays intensity={0.6} />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-gold-soft/70 sm:text-sm"
        >
          {GIFT.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold sm:text-5xl"
        >
          <span className="text-aurora-gold">{GIFT.lines[0]}</span>
        </motion.h2>

        {/* gift stage */}
        <div className="relative mt-14 flex h-72 w-full items-end justify-center sm:h-80" style={{ perspective: 1200 }}>
          <motion.div
            className="absolute bottom-6 left-1/2 h-20 w-64 -translate-x-1/2 rounded-full"
            animate={
              held
                ? { boxShadow: ['0 0 60px 6px rgba(233,196,106,0.5)', '0 0 110px 20px rgba(233,196,106,0.4)', '0 0 60px 6px rgba(233,196,106,0.5)'] }
                : { boxShadow: ['0 0 60px 6px rgba(167,139,250,0.35)', '0 0 90px 16px rgba(236,72,153,0.3)', '0 0 60px 6px rgba(167,139,250,0.35)'] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          <AnimatePresence>
            {open && (
              <motion.div
                key="beam"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="pointer-events-none absolute bottom-24 left-1/2 h-[46vh] w-72 origin-bottom -translate-x-1/2"
                style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(245,215,146,0.6) 0%, rgba(216,180,254,0.35) 35%, rgba(124,58,237,0.12) 60%, transparent 75%)', filter: 'blur(2px)' }}
              />
            )}
          </AnimatePresence>

          <motion.div
            className="relative flex flex-col items-center"
            animate={open ? { scale: 0.94 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* box body */}
            <div className="relative z-10 -mt-10 flex h-32 w-56 flex-col overflow-hidden rounded-b-2xl rounded-t-md sm:h-36 sm:w-64"
              style={{
                background: held
                  ? 'linear-gradient(135deg, #f5d792, #e9c46a 45%, #d9a441)'
                  : 'linear-gradient(135deg, #db2777, #a21caf 55%, #4c1d95)',
                boxShadow: held ? '0 30px 60px -15px rgba(233,196,106,0.6)' : '0 30px 60px -15px rgba(0,0,0,0.6)',
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)]" />
              <div className="absolute left-1/2 top-0 h-full w-9 -translate-x-1/2 bg-gradient-to-b from-gold-soft to-gold" />
              <div className="absolute left-7 top-1/2 h-2 w-28 -translate-y-1/2 -rotate-6 rounded-full bg-gold-soft/30 blur-sm" />

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-2 top-2 bottom-6 rounded-b-xl"
                    style={{ background: 'linear-gradient(180deg, rgba(255,240,200,0.95), rgba(233,196,106,0.4))', boxShadow: 'inset 0 0 30px rgba(255,255,255,0.8)' }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* lid */}
            <motion.div
              className="absolute -top-1 z-20 flex flex-col items-center"
              animate={open ? { y: -150, x: 18, rotate: -18, opacity: 0, scale: 1.1 } : { y: 0, x: 0, rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: 'backOut' }}
              style={{ transformOrigin: '50% 100%' }}
            >
              <div
                className="h-8 w-60 rounded-t-lg rounded-b-sm sm:h-8"
                style={{ width: '264px', background: held ? 'linear-gradient(135deg, #f5d792, #e9c46a)' : 'linear-gradient(135deg, #ec4899, #a21caf 60%, #6d28d9)' }}
              />
              <div className="absolute left-1/2 top-0 h-full w-9 -translate-x-1/2 bg-gradient-to-b from-gold-soft to-gold" />
              <div className="-mt-1">
                <div className="relative">
                  <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: held ? 'linear-gradient(135deg,#f5d792,#d9a441)' : 'linear-gradient(135deg,#c4b5fd,#ec4899)', boxShadow: '0 0 20px -2px rgba(255,255,255,0.35)' }} />
                  <div className="absolute left-1/2 top-1/2 -ml-8 -mt-3.5 h-7 w-14 -translate-y-full rounded-tl-full rounded-tr-full shadow [clip-path:polygon(0_50%,50%_0,100%_50%,50%_100%)]" style={{ background: held ? 'linear-gradient(135deg,#f5d792,#d9a441)' : 'linear-gradient(135deg,#a78bfa,#f472b6)' }} />
                  <div className="absolute right-1/2 top-1/2 -mr-8 -mt-3.5 h-7 w-14 -translate-y-full rounded-tl-full rounded-tr-full shadow [clip-path:polygon(0_50%,50%_0,100%_50%,50%_100%)]" style={{ background: held ? 'linear-gradient(135deg,#f5d792,#d9a441)' : 'linear-gradient(135deg,#a78bfa,#f472b6)' }} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <AnimatePresence>
          {!open ? (
            <motion.div
              key="btn"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex flex-col items-center gap-2"
            >
              <GradientButton onClick={openGift} onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold}>
                <Gift className="h-4 w-4" />
                {GIFT.button} 🎁
              </GradientButton>
              <p className="text-[11px] uppercase tracking-[0.25em] text-violet-300/40 sm:text-xs">
                {held ? 'it’s glowing gold now ✨' : 'hold the button for a little secret…'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="msg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="glass mt-12 max-w-xl rounded-3xl px-7 py-8 sm:px-10"
            >
              <Sparkles className="mx-auto mb-4 h-6 w-6 text-gold-soft" />
              <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                <span className="text-aurora-gold">{GIFT.reveal[0]}</span>
              </p>
              <p className="mt-4 text-base leading-relaxed text-violet-200/85 sm:text-lg">{GIFT.reveal[1]}</p>
              <div className="mt-6 flex items-center justify-center gap-2">
                <Heart className="h-6 w-6 fill-pink-400/90 text-pink-300" />
                <p className="font-display text-xl font-bold text-pink-100 sm:text-2xl">{GIFT.me}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Laugh, MessagesSquare, Plus, Sparkles, Zap } from 'lucide-react'
import { useState } from 'react'
import { TIMELINE } from '../lib/content'
import Orbs from './ui/Orbs'

const ICONS = {
  sparkles: Sparkles,
  messages: MessagesSquare,
  zap: Zap,
  laugh: Laugh,
  heart: Heart,
}

function Chapter({ chapter, index, open, onToggle }) {
  const Icon = ICONS[chapter.icon] ?? Sparkles
  const isLast = index === TIMELINE.chapters.length - 1

  return (
    <div className="relative flex w-full gap-5 sm:gap-8">
      {/* node + connector column */}
      <div className="flex w-12 shrink-0 flex-col items-center self-stretch">
        <motion.div
          onClick={onToggle}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.94 }}
          className={`grid h-12 w-12 cursor-pointer place-items-center rounded-full ring-2 transition ${
            open
              ? 'bg-gradient-to-br from-pink-500 to-violet-600 ring-pink-300/50 shadow-[0_0_30px_-4px_rgba(236,72,153,0.6)]'
              : 'bg-gradient-to-br from-violet-700 to-fuchsia-800 ring-violet-300/30'
          }`}
        >
          {open ? (
            <span className="font-display text-base font-bold text-white">{chapter.no}</span>
          ) : (
            <Icon className="h-5 w-5 text-violet-100" />
          )}
        </motion.div>
        {!isLast && (
          <motion.div
            className="w-px flex-1 bg-gradient-to-b from-violet-500/50 to-fuchsia-500/20"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3 }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>

      {/* card */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-12%' }}
        transition={{ delay: 0.15 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
        className="flex-1 pb-8"
      >
        <motion.button
          onClick={onToggle}
          className="glass group w-full cursor-pointer rounded-2xl p-5 text-left transition sm:p-6"
          animate={open ? { scale: 1.01 } : {}}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-display text-xs font-semibold tracking-[0.3em] text-pink-300/80">
                Chapter {chapter.no}
              </span>
              <h3 className="font-display text-lg font-bold text-violet-50 sm:text-xl">{chapter.title}</h3>
            </div>
            <motion.span
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.3 }}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-violet-200 ring-1 ring-white/10"
            >
              <Plus className="h-4 w-4" />
            </motion.span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-violet-200/75 sm:text-base">{chapter.text}</p>
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="glass mt-3 rounded-2xl border-l-2 border-pink-400/40 p-5 sm:p-6">
                <p className="text-base leading-relaxed text-violet-100/90 sm:text-lg">{chapter.detail}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default function FriendshipTimeline() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="relative overflow-hidden px-6 py-28 sm:py-36">
      <Orbs which={['a', 'c']} />

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-violet-300/70 sm:text-sm">
            chapter by chapter
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            <span className="text-aurora">{TIMELINE.title}</span>
          </h2>
          <p className="mt-3 text-sm text-violet-200/60 sm:text-base">tap a chapter to open it</p>
        </motion.div>

        <div className="flex flex-col gap-1">
          {TIMELINE.chapters.map((chapter, i) => (
            <Chapter
              key={chapter.no}
              chapter={chapter}
              index={i}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
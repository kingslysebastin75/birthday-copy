import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Infinity as InfinityIcon, Plus, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import { FINAL, getSecretsDone, STORAGE_KEYS } from '../lib/content'
import { fx } from '../lib/fx'

function CreateMemory({ onClose }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const save = () => {
    if (!title.trim() || !body.trim()) return
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.memories) || '[]')
      const next = [...existing, { title: title.trim(), body: body.trim() }]
      localStorage.setItem(STORAGE_KEYS.memories, JSON.stringify(next.slice(-3)))
      fx.burst({ count: 70, mode: 'fountain' })
      fx.notifyMemories()
      fx.toast('saved ✨ it now glows as a new star in the constellation')
      onClose()
    } catch {
      /* noop */
    }
  }

  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="glass-strong relative z-10 w-full max-w-md rounded-3xl p-7 sm:p-8"
      >
        <button onClick={onClose} className="absolute top-4 right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-violet-200/70 transition hover:bg-white/10 hover:text-white" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
        <h3 className="font-display text-2xl font-bold text-violet-50">Create a memory ⭐</h3>
        <p className="mt-2 text-sm text-violet-200/70">
          Add a memory and it becomes a brand-new star in the constellation. It’s saved on this device.
        </p>
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-violet-300/60">memory title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. That one road trip…"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-violet-50 outline-none transition placeholder:text-violet-300/40 focus:border-pink-300/50"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-violet-300/60">the memory</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              placeholder="Write it like it's a note for later…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-violet-50 outline-none transition placeholder:text-violet-300/40 focus:border-pink-300/50"
            />
          </label>
        </div>
        <motion.button
          onClick={save}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="btn-shimmer mt-6 w-full cursor-pointer rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-xl"
        >
          Save this memory ✨
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export default function FinalScreen({ onReplay }) {
  const [showCreate, setShowCreate] = useState(false)
  const secretsDone = getSecretsDone()

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="orb orb-pink absolute bottom-[-15%] left-1/2 h-[55vh] w-[85vw] -translate-x-1/2" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        {FINAL.lines.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-18%' }}
            transition={{ delay: i * 0.35, duration: 1.1 }}
            className="mb-3 text-xl font-light text-white/80 sm:text-3xl"
          >
            {line}
          </motion.p>
        ))}

        <div className="mt-8 space-y-2">
          {FINAL.list.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: 1 + i * 0.25, duration: 0.9 }}
              className="text-base text-violet-200/85 sm:text-xl"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 2.6, duration: 1.3 }}
          className="mt-12 font-display text-3xl font-black sm:text-5xl"
        >
          <span className="text-aurora-gold">HAPPY BIRTHDAY, {''}METHINI RAI ❤️</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3.6, duration: 1.3 }}
          className="mt-12 text-lg font-light text-white/75 sm:text-2xl"
        >
          {FINAL.close}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 4.4, duration: 1.3 }}
          className="mt-2 font-display text-2xl font-semibold text-violet-100 sm:text-4xl"
        >
          But {FINAL.close2}
        </motion.p>

        {secretsDone && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 5.2, duration: 1.4 }}
            className="mt-8 italic text-gold-soft/80"
          >
            p.s. — you finished both quizzes. the universe confirms you are, in fact,
            her best friend. this secret one’s just for you. 🌌
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 5.4, duration: 1 }}
          className="mt-14 flex flex-col items-center gap-5"
        >
          <div className="flex items-center gap-3 text-violet-300/60">
            <Heart className="h-4 w-4 fill-pink-400/70 text-pink-300" />
            <InfinityIcon className="h-4 w-4" />
            <Heart className="h-4 w-4 fill-pink-400/70 text-pink-300" />
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <motion.button
              onClick={onReplay}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-300/30 bg-white/5 px-6 py-3 text-sm font-medium tracking-wide text-violet-100 transition hover:border-pink-300/50 hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              Experience It Again ↻
            </motion.button>
            <button
              onClick={() => setShowCreate(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-6 py-3 text-sm font-medium tracking-wide text-gold-soft transition hover:border-gold/60 hover:bg-white/10"
            >
              <Plus className="h-4 w-4" />
              Create a Memory
            </button>
          </div>
        </motion.div>

        <p className="mt-12 text-[11px] uppercase tracking-[0.3em] text-violet-300/40 sm:text-xs">
          made with love, just for you ✨
        </p>
      </div>

      <AnimatePresence>
        {showCreate && <CreateMemory onClose={() => setShowCreate(false)} />}
      </AnimatePresence>
    </section>
  )
}
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { PHOTO } from '../lib/content'
import Orbs from './ui/Orbs'

function Polaroid({ caption, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: index % 2 ? 5 : -5 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 3 : -3 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ delay: index * 0.18, duration: 0.9, ease: 'easeOut' }}
      whileHover={{ y: -10, rotate: 0, scale: 1.03 }}
      className="polaroid w-56 cursor-pointer sm:w-60"
    >
      {/* empty photo area */}
      <div className="relative grid h-44 w-full place-items-center overflow-hidden rounded-sm bg-gradient-to-br from-violet-900 via-fuchsia-900/70 to-violet-950 sm:h-48">
        <div className="absolute inset-0 opacity-40" style={{ background: 'radial-gradient(90% 70% at 50% 30%, rgba(167,139,250,0.28), transparent 65%)' }} />
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.6 }}
          className="absolute h-20 w-20 rounded-full border border-white/10" />
        <div className="relative flex flex-col items-center gap-2">
          <Camera className="h-6 w-6 text-violet-300/60" />
          <p className="px-4 text-center font-hand text-xl text-violet-100/80 sm:text-2xl">{caption}</p>
        </div>
      </div>
      <div className="mt-2 h-4 w-28 rounded bg-white/80" />
    </motion.div>
  )
}

export default function PhotoPlaceholder() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-32">
      <Orbs which={['b', 'a']} />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-violet-300/60 sm:text-sm"
        >
          reserved for us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold sm:text-5xl"
        >
          <span className="text-aurora">{PHOTO.title}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-4 text-violet-200/70"
        >
          {PHOTO.subtitle}
        </motion.p>

        <div className="mt-16 flex flex-wrap items-start justify-center gap-8 sm:gap-10">
          {PHOTO.captions.map((c, i) => (
            <Polaroid key={c} caption={c} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 1.2 }}
          className="mt-14 text-sm italic text-violet-300/50"
        >
          these frames are already yours — the pictures just haven’t been taken yet.
        </motion.p>
      </div>
    </section>
  )
}
import { motion } from 'framer-motion'

const VARIANTS = {
  a: ['orb orb-purple', 'w-[45vw] h-[45vw] sm:w-[34vw] sm:h-[34vw]', 'top-[-12%] left-[-10%]'],
  b: ['orb orb-pink', 'w-[40vw] h-[40vw] sm:w-[30vw] sm:h-[30vw]', 'bottom-[-14%] right-[-8%]'],
  c: ['orb orb-gold', 'w-[28vw] h-[28vw] sm:w-[22vw] sm:h-[22vw]', 'top-[38%] right-[-12%]'],
  d: ['orb orb-purple', 'w-[30vw] h-[30vw]', 'bottom-[-6%] left-[-14%] opacity-60'],
}

/**
 * Decorative blurred gradient orbs, absolutely positioned inside a section.
 */
export default function Orbs({ which = ['a', 'b', 'c'] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {which.map((k) => {
        const [cls, size, pos] = VARIANTS[k] ?? VARIANTS.a
        return (
          <motion.div
            key={k}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
            className={`absolute ${size} ${pos} ${cls}`}
          />
        )
      })}
    </div>
  )
}
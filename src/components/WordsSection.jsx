import { motion } from 'framer-motion'
import { WORDS } from '../lib/content'
import LightRays from './effects/LightRays'

export default function WordsSection() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28"
      style={{ background: 'radial-gradient(120% 90% at 50% 50%, #0c0620 0%, #050211 70%)' }}
    >
      <LightRays intensity={0.35} />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-violet-300/70 sm:text-sm"
        >
          straight from the heart
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1 }}
          className="font-display text-3xl font-bold sm:text-5xl"
        >
          <span className="text-aurora">{WORDS.title}</span>
        </motion.h2>
      </div>

      {/* floating words */}
      <div className="relative z-10 mx-auto mt-6 h-[52vh] w-full max-w-3xl sm:h-[56vh]">
        {WORDS.lines.map((word, i) => (
          <span
            key={word}
            className={`float-word absolute left-1/2 top-1/2 font-display font-black tracking-tight ${i % 2 ? 'text-blush/90' : 'text-violet-100/90'}`}
            style={{
              '--wd': `${7.5 + (i % 3) * 1.1}s`,
              '--wg': `${i * 1.25}s`,
              '--ws': 1 + (i % 2 === 0 ? 0.12 : -0.06),
              fontSize: `clamp(2.4rem, ${5.2 - i * 0.18}vw, 5rem)`,
              textShadow: '0 0 40px rgba(167,139,250,0.35)',
            }}
          >
            {word}
          </span>
        ))}
      </div>

      {/* before / outro */}
      <div className="relative z-10 mx-auto max-w-xl text-center">
        {WORDS.before.map((text, i) => (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ delay: i * 0.5, duration: 1 }}
            className="mb-3 text-lg font-light text-violet-200/85 sm:text-2xl"
          >
            {text}
          </motion.p>
        ))}
      </div>
    </section>
  )
}
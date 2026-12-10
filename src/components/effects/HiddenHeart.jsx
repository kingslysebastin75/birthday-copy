import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { fx } from '../../lib/fx'

const WORDS = ['hey', 'you', 'found', 'a', 'heart', '❤️']

export default function HiddenHeart() {
  const [current, setCurrent] = useState(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    let timer
    const schedule = () => {
      timer = setTimeout(() => {
        setCurrent({
          x: 8 + Math.random() * 82,
          y: 18 + Math.random() * 62,
          size: 20 + Math.random() * 26,
          up: Math.random() > 0.5,
        })
        setCount((c) => c + 1)
        setTimeout(() => setCurrent(null), 1800)
        schedule()
      }, 9000 + Math.random() * 14000)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [])

  // third heart whispers the easter-egg words
  useEffect(() => {
    if (count === 3) fx.toast(WORDS.join(' '), 3800)
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-[25]" aria-hidden="true">
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0, scale: 0.3, y: 20 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.3, 1, 1],
              y: [20, 0, 0, -26],
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="absolute"
            style={{ left: `${current.x}%`, top: `${current.y}%` }}
          >
            <Heart
              className={`drop-shadow-[0_0_18px_rgba(244,114,182,0.8)] ${current.up ? '' : 'rotate-12'}`}
              style={{ width: current.size, height: current.size, color: '#f9a8d4' }}
              fill="rgba(244,114,182,0.55)"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
import { motion } from 'framer-motion'

function Balloon({ left, color, size = 1, delay, duration, rise }) {
  const grad = {
    pink: 'linear-gradient(135deg, #f9a8d4, #db2777 70%)',
    violet: 'linear-gradient(135deg, #c4b5fd, #7c3aed 70%)',
    gold: 'linear-gradient(135deg, #f5d792, #e9c46a 70%)',
    blush: 'linear-gradient(135deg, #fbcfe8, #f472b6 70%)',
  }
  const w = 34 * size
  const h = 44 * size
  return (
    <motion.div
      className="pointer-events-none absolute bottom-0"
      style={{ left, width: w, height: h, transformOrigin: 'bottom center' }}
      initial={{ y: 0 }}
      animate={{ y: `-${rise}%` }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <motion.div
        className="h-full w-full rounded-[50%_50%_48%_48%/55%_55%_45%_45%]"
        style={{ background: grad[color], boxShadow: `inset -${7 * size}px -${5 * size}px ${14 * size}px rgba(0,0,0,0.25), inset ${6 * size}px ${4 * size}px ${10 * size}px rgba(255,255,255,0.3)` }}
        animate={{ x: [0, 10, -8, 0], rotate: [0, 5, -4, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="mx-auto h-6 w-px bg-white/25" style={{ height: `${26 * size}px` }} />
      <div className="mx-auto" style={{ borderLeft: `${3 * size}px solid transparent`, borderRight: `${3 * size}px solid transparent`, borderTop: `${5 * size}px solid ${color === 'gold' ? '#e9c46a' : color === 'violet' ? '#7c3aed' : '#db2777'}` }} />
    </motion.div>
  )
}

export default function Balloons() {
  const list = [
    { left: '8%', color: 'pink', size: 1, delay: 0, duration: 22, rise: 130 },
    { left: '24%', color: 'violet', size: 0.7, delay: 5, duration: 26, rise: 120 },
    { left: '78%', color: 'gold', size: 1.1, delay: 2, duration: 24, rise: 135 },
    { left: '90%', color: 'blush', size: 0.8, delay: 8, duration: 28, rise: 125 },
    { left: '62%', color: 'pink', size: 0.65, delay: 12, duration: 30, rise: 140 },
    { left: '38%', color: 'blush', size: 0.9, delay: 6, duration: 25, rise: 130 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {list.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}
    </div>
  )
}
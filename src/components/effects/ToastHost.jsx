import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { fx } from '../../lib/fx'

export default function ToastHost() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    return fx.onToast(({ message, duration }) => {
      const id = Date.now() + Math.random()
      setToasts((t) => [...t, { id, message }])
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), duration)
    })
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-8 z-[120] flex flex-col items-center gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="toast"
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
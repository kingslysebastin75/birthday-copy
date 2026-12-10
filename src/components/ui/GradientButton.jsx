import { motion } from 'framer-motion'

export default function GradientButton({
  children,
  onClick,
  className = '',
  glow = true,
  type = 'button',
  ...rest
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      animate={
        glow
          ? {
              boxShadow: [
                '0 0 22px -4px rgba(167,139,250,0.55)',
                '0 0 38px -2px rgba(236,72,153,0.6)',
                '0 0 22px -4px rgba(167,139,250,0.55)',
              ],
            }
          : undefined
      }
      transition={
        glow
          ? { boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }
          : undefined
      }
      className={`btn-shimmer relative inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 px-7 py-3.5 font-sans text-sm font-semibold tracking-wide text-white shadow-xl ${className}`}
      style={{ textShadow: '0 1px 8px rgba(0,0,0,0.35)' }}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
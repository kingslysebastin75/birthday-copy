import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music2, VolumeX } from 'lucide-react'

const AUDIO_SOURCES = [
  '/audio/birthday-music.mp3',
  '/audio/birthday-music.m4a',
  '/audio/birthday-music.wav'
]

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const sourceIndexRef = useRef(0)

  const startMusic = useCallback(() => {
    if (!audioRef.current) return
    const playPromise = audioRef.current.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch((error) => {
          console.log('Autoplay or playback interaction required:', error)
        })
    }
  }, [])

  // Initialize audio on mount
  useEffect(() => {
    sourceIndexRef.current = 0

    const audio = new Audio()
    audio.src = AUDIO_SOURCES[0]
    audio.volume = 0.35 // 35% gentle background volume
    audio.loop = true
    audio.preload = 'auto'

    const handleError = () => {
      // Try fallback audio formats if first one fails
      if (sourceIndexRef.current < AUDIO_SOURCES.length - 1) {
        sourceIndexRef.current += 1
        audio.src = AUDIO_SOURCES[sourceIndexRef.current]
        audio.load()
      }
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    audio.addEventListener('error', handleError)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    audioRef.current = audio

    // Attach global starter
    window.startBackgroundMusic = startMusic
    const onStartEvent = () => startMusic()
    window.addEventListener('start-birthday-music', onStartEvent)

    return () => {
      window.removeEventListener('start-birthday-music', onStartEvent)
      delete window.startBackgroundMusic
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [startMusic])

  // Toggle play/pause
  const toggleMusic = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      const playPromise = audioRef.current.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true)
          })
          .catch((error) => {
            console.log('Audio playback failed:', error)
          })
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
    >
      <button
        onClick={toggleMusic}
        className="group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-slate-950/70 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
        style={{
          border: '1px solid rgba(167, 139, 250, 0.25)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause background music' : 'Play background music'}
      >
        {/* Glowing aura when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.95, 1.15, 0.95] }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30"
              style={{ filter: 'blur(8px)' }}
            />
          )}
        </AnimatePresence>

        {/* Rotating glowing ring when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-2px] rounded-full border border-violet-400/40 border-t-pink-400/60"
            />
          )}
        </AnimatePresence>

        {/* Inner subtle glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/10 to-transparent" />

        {/* Music icon */}
        <div className="relative z-10 flex items-center justify-center">
          {isPlaying ? (
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Music2 className="h-5 w-5 text-violet-200" />
            </motion.div>
          ) : (
            <VolumeX className="h-5 w-5 text-violet-300/60" />
          )}
        </div>
      </button>
    </motion.div>
  )
}
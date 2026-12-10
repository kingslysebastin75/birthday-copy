import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import ParticleField from './components/effects/ParticleField'
import Confetti from './components/effects/Confetti'
import Grain from './components/effects/Grain'
import HiddenHeart from './components/effects/HiddenHeart'
import LightRays from './components/effects/LightRays'
import ToastHost from './components/effects/ToastHost'
import Intro from './components/Intro'
import PersonalityCheck from './components/PersonalityCheck'
import CinematicReveal from './components/CinematicReveal'
import BackgroundMusic from './components/BackgroundMusic'
import FriendshipTimeline from './components/FriendshipTimeline'
import BestFriendQuiz from './components/BestFriendQuiz'
import MemoryConstellation from './components/MemoryConstellation'
import WordsSection from './components/WordsSection'
import SecretGift from './components/SecretGift'
import Letter from './components/Letter'
import PhotoPlaceholder from './components/PhotoPlaceholder'
import FriendshipPromise from './components/FriendshipPromise'
import FutureMemories from './components/FutureMemories'
import BirthdayReveal from './components/BirthdayReveal'
import FinalScreen from './components/FinalScreen'
import { fx, fxState } from './lib/fx'
import { SECRETS } from './lib/content'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return <motion.div className="progress-bar" style={{ scaleX }} />
}

function useKonami() {
  useEffect(() => {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let i = 0
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (k === seq[i]) {
        i += 1
        if (i === seq.length) {
          i = 0
          fxState.setIntensity(3)
          fx.burst({ count: 260, mode: 'shower' })
          fx.burst({ count: 200, mode: 'cannon' })
          fx.toast(SECRETS.konamiToast, 4200)
          setTimeout(() => fxState.setIntensity(1), 8000)
        }
      } else {
        i = k === seq[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

export default function App() {
  const [entered, setEntered] = useState(false)
  useKonami()

  const replay = () => {
    setEntered(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="relative min-h-screen bg-ink text-violet-50">
      {/* global background gradient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'radial-gradient(100% 60% at 50% 10%, #100a22 0%, #07030d 55%, #050208 100%)' }}
      />

      {/* cinematic vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[5]"
        style={{ background: 'radial-gradient(120% 90% at 50% 50%, transparent 58%, rgba(2,1,8,0.55) 100%)' }}
      />

      <ParticleField />
      <LightRays intensity={0.22} />
      <Confetti />
      <HiddenHeart />
      <Grain />
      <ToastHost />

      <ScrollProgress />
      <BackgroundMusic />

      {entered && (
        <main className="relative z-10">
          <PersonalityCheck />
          <CinematicReveal />
          <FriendshipTimeline />
          <BestFriendQuiz />
          <MemoryConstellation />
          <WordsSection />
          <SecretGift />
          <Letter />
          <PhotoPlaceholder />
          <FriendshipPromise />
          <FutureMemories />
          <BirthdayReveal />
          <FinalScreen onReplay={replay} />
        </main>
      )}

      {!entered && <Intro onEnter={() => setEntered(true)} />}
    </div>
  )
}
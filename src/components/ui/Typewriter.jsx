import { useEffect, useRef, useState } from 'react'

/**
 * Cinematic line-by-line typewriter.
 * mode = 'stack' keeps previous lines visible (intro / emotional letter style).
 * mode = 'replace' swaps to the next line after a hold (one-liner reveals).
 */
export default function Typewriter({
  lines,
  speed = 34,
  hold = 1400,
  mode = 'stack',
  start = true,
  className = '',
  lineClassName = '',
  lineProps,
  onDone,
  onLine,
  caret = true,
}) {
  const [typedCount, setTypedCount] = useState(0)
  const [lineIdx, setLineIdx] = useState(0)
  const [done, setDone] = useState(false)
  const doneRef = useRef(false)
  const prevStartRef = useRef(start)

  useEffect(() => {
    if (start && !prevStartRef.current) {
      setLineIdx(0)
      setTypedCount(0)
      doneRef.current = false
      setDone(false)
    }
    prevStartRef.current = start
    if (!start) return
    let timer
    const current = lines[lineIdx]
    if (!current) {
      if (!doneRef.current) {
        doneRef.current = true
        setDone(true)
        onDone?.()
      }
      return
    }
    onLine?.(lineIdx)

    if (typedCount < current.length) {
      timer = setTimeout(() => setTypedCount((c) => c + 1), speed)
    } else if (lineIdx < lines.length - 1) {
      timer = setTimeout(() => {
        setLineIdx((i) => i + 1)
        setTypedCount(0)
      }, hold)
    } else if (!doneRef.current) {
      doneRef.current = true
      setDone(true)
      onDone?.()
    }

    return () => clearTimeout(timer)
  }, [typedCount, lineIdx, lines, speed, hold, mode, onDone, onLine, start])

  const shown = mode === 'stack' ? lines.slice(0, lineIdx + 1) : [lines[lineIdx]].filter(Boolean)

  return (
    <div className={className}>
      {shown.map((line, shownIdx) => {
        const isActive = shownIdx === shown.length - 1
        const visible = isActive ? line.slice(0, typedCount) : line
        return (
          <p
            key={`${lineIdx}-${shownIdx}`}
            className={`${lineClassName} ${isActive && !done && caret ? 'caret' : ''}`}
            {...lineProps?.(shownIdx, isActive, done)}
          >
            {visible}
          </p>
        )
      })}
    </div>
  )
}
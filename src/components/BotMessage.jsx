import { useEffect, useState } from 'react'

const CHARACTER_DELAY_MS = 22
const LINE_PAUSE_MS = 380

/**
 * Reveals each line of a bot answer with a typing effect, one line at a time.
 * - animate=false shows the full text instantly (used for the welcome message).
 * - onTick is called on every typed character (used to keep the list scrolled down).
 * - onDone is called when the whole answer has been shown.
 */
export default function BotMessage({ lines, animate, onTick, onDone }) {
  const [lineIndex, setLineIndex] = useState(animate ? 0 : lines.length)
  const [charCount, setCharCount] = useState(0)
  const isFinished = lineIndex >= lines.length

  useEffect(() => {
    if (isFinished) {
      onDone?.()
      return undefined
    }

    const currentLine = lines[lineIndex]

    if (charCount < currentLine.length) {
      const timer = setTimeout(() => {
        setCharCount((count) => count + 1)
        onTick?.()
      }, CHARACTER_DELAY_MS)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(() => {
      setLineIndex((index) => index + 1)
      setCharCount(0)
    }, LINE_PAUSE_MS)
    return () => clearTimeout(timer)
  }, [lineIndex, charCount, isFinished, lines, onTick, onDone])

  const visibleLines = lines.slice(0, Math.min(lineIndex + 1, lines.length))

  return (
    <div className="bot-text">
      {visibleLines.map((line, index) => {
        const isCurrent = index === lineIndex && !isFinished
        const text = index < lineIndex ? line : line.slice(0, charCount)
        return (
          <p key={index} className="bot-line">
            {text}
            {isCurrent && <span className="cursor" aria-hidden="true" />}
          </p>
        )
      })}
    </div>
  )
}

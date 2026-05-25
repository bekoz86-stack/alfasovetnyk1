import { useEffect, useRef, useState } from 'react'
import { NEWS_TICKER } from '../data/homeDashboard'
import styles from './NewsMarquee.module.css'

const INTERVAL_MS = 5500
const SLIDE_PX = 42

export function NewsMarquee() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const n = NEWS_TICKER.length

  useEffect(() => {
    if (paused) {
      if (tickRef.current) {
        clearInterval(tickRef.current)
        tickRef.current = null
      }
      return
    }
    tickRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % n)
    }, INTERVAL_MS)
    return () => {
      if (tickRef.current) clearInterval(tickRef.current)
    }
  }, [paused, n])

  return (
    <div className={styles.wrap} aria-label="Новости отрасли">
      <div
        className={styles.viewport}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <div
          className={styles.track}
          style={{
            height: n * SLIDE_PX,
            transform: `translateY(-${index * SLIDE_PX}px)`,
          }}
        >
          {NEWS_TICKER.map((item, i) => (
            <div
              key={`${item.text}-${i}`}
              className={`${styles.slide} ${item.kind === 'fun' ? styles.fun : ''}`}
              style={{ height: SLIDE_PX }}
            >
              <span className={styles.src}>{item.source}</span>
              <span className={styles.line}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEMO_TOUR_STEPS } from './demoTourSteps'
import styles from './DemoTour.module.css'

export function DemoTour() {
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)

  const step = DEMO_TOUR_STEPS[stepIndex]!
  const progressPct = ((stepIndex + 1) / DEMO_TOUR_STEPS.length) * 100

  useEffect(() => {
    navigate(step.path, { replace: true })
    const timer = window.setTimeout(() => {
      if (stepIndex + 1 >= DEMO_TOUR_STEPS.length) return
      setStepIndex((i) => i + 1)
    }, step.durationMs)
    return () => window.clearTimeout(timer)
  }, [navigate, step.path, step.durationMs, stepIndex])

  return (
    <div className={styles.bar} aria-live="polite">
      <p className={styles.caption}>{step.caption}</p>
      <div className={styles.track} role="progressbar" aria-valuenow={Math.round(progressPct)} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.fill} style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  )
}

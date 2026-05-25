import { useCallback, useRef, useState } from 'react'
import mascotArt from '../assets/advisor-mascot.png'
import styles from './AdvisorOrb.module.css'

const LEAVE_MS = 240

export function AdvisorOrb() {
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [sentDemo, setSentDemo] = useState(false)
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelLeave = useCallback(() => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current)
      leaveTimer.current = null
    }
  }, [])

  const show = useCallback(() => {
    cancelLeave()
    setOpen(true)
  }, [cancelLeave])

  const scheduleHide = useCallback(() => {
    cancelLeave()
    leaveTimer.current = window.setTimeout(() => {
      setOpen(false)
      leaveTimer.current = null
    }, LEAVE_MS)
  }, [cancelLeave])

  const sendDemo = () => {
    if (!question.trim()) return
    setSentDemo(true)
    setQuestion('')
    window.setTimeout(() => setSentDemo(false), 2800)
  }

  return (
    <div className={styles.anchor}>
      <div
        className={styles.bubbleHost}
        onMouseEnter={show}
        onMouseLeave={scheduleHide}
        onFocus={show}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            scheduleHide()
          }
        }}
      >
        <div
          id="advisor-orb-panel"
          className={`${styles.flyout} ${open ? styles.flyoutOpen : ''}`}
          aria-hidden={!open}
          inert={!open}
        >
          <div className={styles.flyoutInner}>
            <img
              className={styles.mascotFly}
              src={mascotArt}
              alt=""
              width={140}
              height={180}
              decoding="async"
            />
            <div className={styles.dialog}>
              {sentDemo ? (
                <p className={styles.dialogNote}>Сообщение принято (демо).</p>
              ) : (
                <>
                  <label htmlFor="advisor-orb-question" className={styles.srOnly}>
                    Вопрос
                  </label>
                  <textarea
                    id="advisor-orb-question"
                    className={styles.textarea}
                    rows={3}
                    placeholder="Ваш вопрос…"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onFocus={show}
                  />
                  <button type="button" className={styles.sendBtn} onClick={sendDemo}>
                    Отправить
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          className={styles.peekHost}
          aria-expanded={open}
          aria-controls="advisor-orb-panel"
          aria-label="Задать вопрос"
          title="Задать вопрос"
        >
          <span className={styles.orbShell} aria-hidden>
            <span className={styles.ring} />
            <span className={styles.core} />
          </span>
        </button>
      </div>
    </div>
  )
}

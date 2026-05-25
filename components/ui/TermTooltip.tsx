import { useCallback, useEffect, useId, useRef, useState } from 'react'
import ui from './ui.module.css'

type Props = {
  term: string
  definition: string
}

export function TermTooltip({ term, definition }: Props) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const popId = useId()

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open, close])

  return (
    <div className={ui.termWrap} ref={wrapRef}>
      <span>{term}</span>
      <button
        type="button"
        className={ui.termBtn}
        aria-expanded={open}
        aria-controls={popId}
        aria-label={`Пояснение: ${term}`}
        onClick={() => setOpen((v) => !v)}
      >
        ?
      </button>
      {open && (
        <div id={popId} className={ui.termPopover} role="tooltip">
          <p className={ui.termPopoverTitle}>{term}</p>
          <p>{definition}</p>
        </div>
      )}
    </div>
  )
}

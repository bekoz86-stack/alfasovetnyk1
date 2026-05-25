import { useRef } from 'react'
import { IconUpload } from './icons'
import ui from './ui.module.css'

type Props = {
  label: string
  hint?: string
  compact?: boolean
  accept?: string
  onFile?: (file: File) => void
}

export function UploadTile({
  label,
  hint,
  compact,
  accept = '.pdf,.xlsx,.xls,.doc,.docx',
  onFile,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = () => {
    const file = inputRef.current?.files?.[0]
    if (file && onFile) onFile(file)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <label className={`${ui.uploadTile} ${compact ? ui.uploadTileCompact : ''}`}>
      <input
        ref={inputRef}
        type="file"
        className={ui.uploadHidden}
        accept={accept}
        onChange={handleChange}
      />
      <IconUpload className={ui.uploadIcon} />
      <span>
        <strong>{label}</strong>
        {hint && !compact && <span style={{ display: 'block', fontSize: 12, marginTop: 4 }}>{hint}</span>}
      </span>
    </label>
  )
}

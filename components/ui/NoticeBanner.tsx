import type { ReactNode } from 'react'
import { IconInfo } from './icons'
import ui from './ui.module.css'

export function NoticeBanner({ children }: { children: ReactNode }) {
  return (
    <div className={ui.noticeBanner} role="status">
      <IconInfo className={ui.noticeIcon} />
      <div>{children}</div>
    </div>
  )
}

import type { ReactNode } from 'react'
import ui from './ui.module.css'

export function IconTileGrid({ children }: { children: ReactNode }) {
  return <div className={ui.tileGrid}>{children}</div>
}

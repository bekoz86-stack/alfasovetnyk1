import type { ReactNode } from 'react'
import ui from './ui.module.css'

type Props = {
  title: string
  lead?: string
  actions?: ReactNode
}

export function PageHeader({ title, lead, actions }: Props) {
  return (
    <header className={ui.pageHeader}>
      <div className={ui.pageHeaderMain}>
        <h1 className={ui.pageTitle}>{title}</h1>
        {lead && <p className={ui.pageLead}>{lead}</p>}
      </div>
      {actions && <div className={ui.pageActions}>{actions}</div>}
    </header>
  )
}

import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { HOLDING } from '../data/rosagroholding'
import { useOnboarding } from '../context/useOnboarding'
import { okvedLabel } from '../data/okvedCatalog'
import {
  IconHome,
  IconBulb,
  IconChart,
  IconUsers,
  IconDoc,
  IconStar,
  IconSettings,
} from '../components/ui/icons'
import styles from './SidebarNav.module.css'

const items: {
  to: string
  label: string
  end?: boolean
  Icon: (p: { className?: string }) => ReactNode
}[] = [
  { to: '/', label: 'Главная', end: true, Icon: IconHome },
  { to: '/finance', label: 'Центр управления финансами', Icon: IconChart },
  { to: '/counterparties', label: 'Контрагенты', Icon: IconUsers },
  { to: '/contracts', label: 'Договоры и контракты', Icon: IconDoc },
  { to: '/ideas', label: 'Идея', Icon: IconBulb },
  { to: '/club', label: 'Клуб клиентов', Icon: IconStar },
  { to: '/settings', label: 'Настройки сервиса', Icon: IconSettings },
]

export function SidebarNav() {
  const { primaryOkved } = useOnboarding()

  return (
    <nav className={styles.nav} aria-label="Разделы Альфа-Советник">
      <div className={styles.brand}>
        <div className={styles.brandTitle}>Альфа-Советник</div>
        <div className={styles.brandSubtitle}>
          {HOLDING.brand} · ОКВЭД {primaryOkved}
        </div>
        <div className={styles.brandActivity}>{okvedLabel(primaryOkved).split(' — ')[1] ?? ''}</div>
      </div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={Boolean(item.end)}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles.linkIcon} aria-hidden>
                <item.Icon />
              </span>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className={styles.footer}>Демо-прототип интерфейса</div>
    </nav>
  )
}

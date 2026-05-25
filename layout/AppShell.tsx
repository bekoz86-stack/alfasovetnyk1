import { Outlet, useLocation } from 'react-router-dom'
import { SidebarNav } from './SidebarNav'
import { TopBar } from './TopBar'
import { GroupConfirmModal } from '../features/onboarding/GroupConfirmModal'
import { AdvisorOrb } from '../components/AdvisorOrb'
import { DemoTour } from '../features/demo/DemoTour'
import { useOnboarding } from '../context/useOnboarding'
import { isDemoMode } from '../lib/demoMode'
import styles from './AppShell.module.css'

const titles: Record<string, string> = {
  '/': 'Главная',
  '/finance': 'Центр управления финансами',
  '/counterparties': 'Контрагенты',
  '/contracts': 'Договоры и контракты',
  '/ideas': 'Идея',
  '/club': 'Клуб клиентов',
  '/settings': 'Настройки сервиса',
}

function titleForPath(pathname: string): string {
  const hit = Object.keys(titles)
    .filter((k) => k !== '/')
    .find((k) => pathname.startsWith(k))
  if (hit) return titles[hit] ?? 'Альфа-Советник'
  return titles['/'] ?? 'Альфа-Советник'
}

export default function AppShell() {
  const location = useLocation()
  const { complete } = useOnboarding()
  const title = titleForPath(location.pathname)
  const demo = isDemoMode()

  return (
    <>
      <div className={styles.root}>
        <SidebarNav />
        <div className={styles.mainColumn}>
          <TopBar title={title} />
          <div className={styles.bodyRow}>
            <main
              key={location.pathname}
              className={`${styles.content} ${demo ? styles.contentDemo : ''}`}
            >
              <Outlet />
            </main>
          </div>
        </div>
      </div>
      {!complete && !demo && <GroupConfirmModal />}
      {demo && <DemoTour />}
      {!demo && <AdvisorOrb />}
    </>
  )
}

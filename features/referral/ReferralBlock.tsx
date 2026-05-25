import { useState } from 'react'
import { REFERRAL_LINK_DEMO } from '../../data/homeDashboard'
import styles from './ReferralBlock.module.css'

type Props = {
  /** Стиль как блок «Отраслевой обзор» на вкладке Идея */
  highlight?: boolean
}

export function ReferralBlock({ highlight = false }: Props) {
  const [toast, setToast] = useState<string | null>(null)

  const copyReferral = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_LINK_DEMO)
      setToast('Реферальная ссылка скопирована в буфер обмена.')
    } catch {
      setToast('Не удалось скопировать — выделите ссылку вручную.')
    }
    window.setTimeout(() => setToast(null), 3500)
  }

  return (
    <section className={highlight ? `${styles.block} ${styles.blockHighlight}` : styles.block}>
      {highlight && <p className={styles.eyebrow}>Приглашение в банк</p>}
      <h3 className={styles.title}>Реферальная ссылка для контрагента</h3>
      <p className={styles.lead}>
        Отправьте контрагенту: после оформления в продукте будет учёт реферала и статистика
        конверсии.
      </p>
      <div className={styles.linkBox}>
        <input readOnly className={styles.linkInput} value={REFERRAL_LINK_DEMO} aria-label="Ссылка" />
        <button type="button" className={styles.btn} onClick={copyReferral}>
          Скопировать ссылку
        </button>
      </div>
      <span className={styles.pill}>Демо-ссылка, не ведёт в реальный продукт</span>
      {toast && <p className={styles.toast}>{toast}</p>}
    </section>
  )
}

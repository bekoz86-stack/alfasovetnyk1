import { useEffect, useId, useState } from 'react'
import type { CreditApplyConfig } from '../../data/creditApply'
import { HOLDING, GROUP_COMPANIES } from '../../data/rosagroholding'
import { formatRub } from '../../lib/formatRub'
import styles from './CreditApplicationModal.module.css'

const borrower = GROUP_COMPANIES[0]!

type Props = {
  config: CreditApplyConfig
  onClose: () => void
  onSubmitted: () => void
}

export function CreditApplicationModal({ config, onClose, onSubmitted }: Props) {
  const titleId = useId()
  const [consent, setConsent] = useState(true)
  const [contactName, setContactName] = useState('Иванов Пётр Сергеевич')
  const [contactPhone, setContactPhone] = useState('+7 (861) 200-45-67')
  const [contactEmail, setContactEmail] = useState('cfo@rosagroholding.demo')

  const amountDisplay = config.amountNote
    ? config.amountNote
    : `${formatRub(config.amountMln, 0)} млн ₽`

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const submit = () => {
    if (!consent) return
    onSubmitted()
    onClose()
  }

  return (
    <div className={styles.backdrop} role="presentation" onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <div>
            <h2 id={titleId} className={styles.title}>
              Заявка на кредитный продукт
            </h2>
            <p className={styles.subtitle}>
              Форма для юридического лица · демо по образцу Альфа-Банка
            </p>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose}>
            Закрыть
          </button>
        </div>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Заёмщик</h3>
          <label className={styles.field}>
            Наименование
            <input readOnly value={HOLDING.legalName} />
          </label>
          <div className={styles.row2}>
            <label className={styles.field}>
              ИНН
              <input readOnly value={borrower.inn} />
            </label>
            <label className={styles.field}>
              ОГРН
              <input readOnly value={borrower.ogrn} />
            </label>
          </div>
          <label className={styles.field}>
            КПП
            <input readOnly value="231001001" />
          </label>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Параметры запроса</h3>
          <label className={styles.field}>
            Продукт
            <input readOnly value={config.productLabel} />
          </label>
          <label className={styles.field}>
            Цель финансирования
            <textarea readOnly rows={3} value={config.purpose} />
          </label>
          <div className={styles.row2}>
            <label className={styles.field}>
              Сумма
              <input readOnly value={amountDisplay} />
            </label>
            <label className={styles.field}>
              Срок, мес.
              <input readOnly value={String(config.termMonths ?? 12)} />
            </label>
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Контактное лицо</h3>
          <label className={styles.field}>
            ФИО
            <input value={contactName} onChange={(e) => setContactName(e.target.value)} />
          </label>
          <div className={styles.row2}>
            <label className={styles.field}>
              Телефон
              <input value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
            </label>
            <label className={styles.field}>
              E-mail
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
              />
            </label>
          </div>
        </section>

        <label className={styles.consent}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          Согласие на обработку персональных данных и передачу сведений в Альфа-Банк (демо).
        </label>

        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={submit} disabled={!consent}>
            Отправить в банк
          </button>
          <button type="button" className={styles.ghost} onClick={onClose}>
            Отмена
          </button>
        </div>
        <p className={styles.demoNote}>
          Демо-прототип: заявка не уходит на сервер банка. В продукте — интеграция с CRM и
          кредитным конвейером Альфа-Банка.
        </p>
      </div>
    </div>
  )
}

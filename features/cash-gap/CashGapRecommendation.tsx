import { useState } from 'react'
import { formatRub } from '../../lib/formatRub'
import { RECOMMENDED_OVERDRAFT_RUB } from '../../data/rosagroholding'
import styles from './CashGapRecommendation.module.css'

type Props = {
  heading?: string
  /** Сумма овердрафта в рублях (по умолчанию — из датасета холдинга). */
  overdraftRub?: number
  /** Доп. контекст под заголовком. */
  detail?: string
}

export function CashGapRecommendation({
  heading = 'Прогноз кассового разрыва',
  overdraftRub = RECOMMENDED_OVERDRAFT_RUB,
  detail = 'По сценарию на основе фактических поступлений и платежей группы «РОСАГРОХОЛДИНГ» ожидается отрицательный остаток 12–15 июня после оплаты ж/д тарифов и фитосанитарных сборов по экспортной цепочке Новороссийск.',
}: Props) {
  const [open, setOpen] = useState(false)
  const amountLabel = formatRub(overdraftRub, 0)

  return (
    <>
      <section className={styles.card} aria-labelledby="cash-gap-title">
        <h2 id="cash-gap-title" className={styles.title}>
          {heading}
        </h2>
        <p className={styles.text}>{detail}</p>
        <div className={styles.meta}>
          Источник: расчётный счёт и валютный контур группы (15 юрлиц), открытые котировки и
          календарь отгрузок (демо-данные).
        </div>
        <div className={styles.actions}>
          <div className={styles.amount}>Овердрафт до {amountLabel} ₽</div>
          <button type="button" className={styles.cta} onClick={() => setOpen(true)}>
            Подать заявку
          </button>
        </div>
      </section>

      {open && (
        <div className={styles.overlay} role="presentation">
          <div className={styles.toast} role="dialog" aria-modal="true" aria-labelledby="demo-title">
            <p id="demo-title" className={styles.toastTitle}>
              Заявка отправлена (демо)
            </p>
            <p className={styles.toastText}>
              В продукте здесь будет переход в заявку на овердрафт с предзаполненной суммой до{' '}
              {amountLabel} ₽ для группы «РОСАГРОХОЛДИНГ».
            </p>
            <button type="button" className={styles.toastBtn} onClick={() => setOpen(false)}>
              Понятно
            </button>
          </div>
        </div>
      )}
    </>
  )
}

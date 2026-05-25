import { useMemo, useState } from 'react'
import { CLUB_ENTITIES } from '../data/clubMembers'
import { HOLDING } from '../data/rosagroholding'
import { PageHeader } from '../components/ui/PageHeader'
import { ReferralBlock } from '../features/referral/ReferralBlock'
import club from './ClubPage.module.css'

function trustBadgeClass(score: number): string {
  if (score >= 80) return club.trustBadge
  if (score >= 65) return `${club.trustBadge} ${club.trustBadgeMid}`
  return `${club.trustBadge} ${club.trustBadgeLow}`
}

export function ClubPage() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [rating, setRating] = useState(5)
  const [review, setReview] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CLUB_ENTITIES.slice(0, 8)
    return CLUB_ENTITIES.filter(
      (e) => e.name.toLowerCase().includes(q) || e.inn.includes(q),
    )
  }, [query])

  const selected = CLUB_ENTITIES.find((e) => e.id === selectedId) ?? filtered[0] ?? null
  const totalReviews = CLUB_ENTITIES.reduce((s, e) => s + e.reviewsCount, 0)
  const avgTrust = Math.round(
    CLUB_ENTITIES.reduce((s, e) => s + e.trustScore, 0) / CLUB_ENTITIES.length,
  )

  const submitReview = () => {
    setToast(`Отзыв о «${selected?.name}» отправлен (демо).`)
    setReview('')
    window.setTimeout(() => setToast(null), 4000)
  }

  return (
    <div>
      <PageHeader
        title="Клуб клиентов"
        lead={`Деловая сеть партнёров для ${HOLDING.brand}: поиск контрагентов, отзывы коллег и приглашение в банк (демо).`}
      />

      <section className={club.clubHero}>
        <p className={club.clubLead}>Сеть доверенных контрагентов</p>
        <h2 className={club.clubTitle}>Отзывы и репутация в агросекторе</h2>
        <p className={club.clubBody}>
          Участники клуба — компании с оборотами по счёту 51 и проверенной историей расчётов. Перед
          сделкой посмотрите индекс доверия и отзывы других клиентов банка, после — пригласите
          партнёра по реферальной ссылке.
        </p>
        <div className={club.clubStats}>
          <div>
            {CLUB_ENTITIES.length} <span>участников в каталоге</span>
          </div>
          <div>
            {totalReviews} <span>отзывов коллег</span>
          </div>
          <div>
            {avgTrust}/100 <span>средний индекс доверия</span>
          </div>
        </div>
      </section>

      <div className={club.grid}>
        <section className={club.panel}>
          <div className={club.panelHead}>Поиск контрагента</div>
          <div className={club.panelBody}>
            <input
              type="search"
              className={club.search}
              placeholder="Название или ИНН"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Поиск в клубе"
            />
            <ul className={club.entityList}>
              {filtered.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className={`${club.entityBtn} ${
                      (selectedId ?? filtered[0]?.id) === e.id ? club.entityBtnActive : ''
                    }`}
                    onClick={() => setSelectedId(e.id)}
                  >
                    <span className={club.entityName}>{e.name}</span>
                    <span className={club.entityMeta}>
                      ИНН {e.inn} · {e.segment} · доверие {e.trustScore}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={club.panel}>
          <div className={club.panelHead}>Карточка и отзыв</div>
          <div className={club.panelBody}>
            {selected ? (
              <>
                <h3 className={club.detailTitle}>{selected.name}</h3>
                <span className={trustBadgeClass(selected.trustScore)}>
                  Индекс доверия {selected.trustScore}/100
                </span>
                <p className={club.detailMeta}>
                  ИНН {selected.inn} · {selected.segment} · Отзывов в клубе:{' '}
                  {selected.reviewsCount}
                </p>
                <div className={club.field}>
                  <label htmlFor="club-rating">Оценка</label>
                  <select
                    id="club-rating"
                    className={club.select}
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} из 5
                      </option>
                    ))}
                  </select>
                </div>
                <div className={club.field}>
                  <label htmlFor="club-review">Ваш отзыв</label>
                  <textarea
                    id="club-review"
                    className={club.textarea}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Опишите опыт работы: сроки, качество, расчёты…"
                  />
                </div>
                <button type="button" className={club.submitBtn} onClick={submitReview}>
                  Оставить отзыв
                </button>
              </>
            ) : (
              <p className={club.empty}>Выберите контрагента из списка слева.</p>
            )}
          </div>
        </section>
      </div>

      <ReferralBlock highlight />

      {toast && <p className={club.toast}>{toast}</p>}
    </div>
  )
}

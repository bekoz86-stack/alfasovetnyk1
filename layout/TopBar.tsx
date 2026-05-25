import styles from './TopBar.module.css'

type Props = {
  title: string
  parentLabel?: string
}

export function TopBar({ title, parentLabel = 'Сервисы' }: Props) {
  return (
    <header className={styles.bar}>
      <div className={styles.left}>
        <div className={styles.breadcrumb}>
          Альфа-Бизнес Онлайн / {parentLabel} / <strong>{title}</strong>
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.iconButton} aria-label="Поиск">
          ⌕
        </button>
        <button type="button" className={styles.iconButton} aria-label="Уведомления">
          ◉
        </button>
        <span className={styles.avatar} title="Профиль">
          ЮЛ
        </span>
      </div>
    </header>
  )
}

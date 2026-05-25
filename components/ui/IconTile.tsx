import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { RecommendationRationale } from '../../data/recommendationRationale'
import { TileIcon } from './icons'
import { RecommendationRationaleBlock } from './RecommendationRationale'
import ui from './ui.module.css'

export type IconTileVariant = 'default' | 'primary' | 'muted' | 'accent'

type Props = {
  icon: string
  title: string
  body?: string
  pill?: string
  variant?: IconTileVariant
  href?: string
  onClick?: () => void
  actionLabel?: string
  onApply?: (e: React.MouseEvent) => void
  rationale?: RecommendationRationale
  children?: ReactNode
}

export function IconTile({
  icon,
  title,
  body,
  pill,
  variant = 'default',
  href,
  onClick,
  actionLabel,
  onApply,
  rationale,
  children,
}: Props) {
  const variantClass =
    variant === 'primary'
      ? ui.tilePrimary
      : variant === 'muted'
        ? ui.tileMuted
        : variant === 'accent'
          ? ui.tileAccent
          : ''

  const inner = (
    <>
      <div className={ui.tileIcon} aria-hidden>
        <TileIcon name={icon} />
      </div>
      <h3 className={ui.tileTitle}>{title}</h3>
      {body && <p className={ui.tileBody}>{body}</p>}
      {rationale && <RecommendationRationaleBlock rationale={rationale} />}
      {children}
      {(pill || onApply) && (
        <div className={ui.tileFooter}>
          {pill && <span className={ui.tilePill}>{pill}</span>}
          {onApply && (
            <button
              type="button"
              className={ui.tileApplyBtn}
              onClick={(e) => {
                e.stopPropagation()
                onApply(e)
              }}
            >
              {actionLabel ?? 'Подать заявку'}
            </button>
          )}
        </div>
      )}
    </>
  )

  const className = `${ui.tile} ${variantClass} ${href || onClick ? ui.tileBtn : ''}`

  if (href) {
    return (
      <Link to={href} className={`${className} ${ui.tileLink}`}>
        {inner}
      </Link>
    )
  }

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {inner}
      </button>
    )
  }

  return <article className={className}>{inner}</article>
}

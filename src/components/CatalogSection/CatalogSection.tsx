import { FC, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/utils'
import chevronRightIcon from '@/shared/assets/icons/chevron-right-icon.svg'
import { SkillCardMock } from './SkillCardMock'
import type { CatalogUser } from './types'

type Props = {
  /** Заголовок блока: "Популярное" / "Новое" / "Точное совпадение" и т.д. */
  title: string
  /** Список пользователей для отображения. */
  users: CatalogUser[]
  /** Ссылка на страницу "Смотреть все". */
  showAllHref?: string
  /** Или колбэк при клике на "Смотреть все". */
  onShowAll?: () => void
  /** Максимум карточек в блоке (по умолчанию 3, как в макете). */
  visibleCount?: number
  /** Состояние загрузки — показывает скелетоны. */
  isLoading?: boolean
  /** Пустой стейт (если users.length === 0 и не isLoading). */
  emptyText?: string
  /** Клик по карточке — переход в профиль. */
  onCardClick?: (userId: string) => void
  /** Клик по избранному в карточке. */
  onFavoriteClick?: (userId: string) => void
  /** Кастомный slot вместо стандартной карточки (когда Dmitriy сделает свою). */
  renderCard?: (user: CatalogUser) => ReactNode
  className?: string
}

/** Стили кнопки "Смотреть все" — вынесены наружу, чтобы не создавать при каждом рендере. */
const SHOW_ALL_BASE_CLASSES =
  'inline-flex items-center gap-space-xs rounded-radius-md border border-border bg-background px-space-md py-space-sm text-size-sm hover:bg-muted transition-colors'

const GRID_CLASSES = 'grid gap-space-md grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

export const CatalogSection: FC<Props> = ({
  title,
  users,
  showAllHref,
  onShowAll,
  visibleCount = 3,
  isLoading = false,
  emptyText = 'Ничего не найдено',
  onCardClick,
  onFavoriteClick,
  renderCard,
  className,
}) => {
  const visibleUsers = users.slice(0, visibleCount)

  return (
    <section
      className={cn('flex flex-col gap-space-lg', className)}
      aria-label={title}
    >
      {/* Заголовок + "Смотреть все" */}
      <header className="flex items-center justify-between gap-space-md">
        <h2 className="text-h2">{title}</h2>

        {(showAllHref || onShowAll) && (
          <ShowAllButton href={showAllHref} onClick={onShowAll} />
        )}
      </header>

      {/* Контент */}
      {isLoading ? (
        <CardsSkeleton count={visibleCount} />
      ) : visibleUsers.length === 0 ? (
        <p className="text-muted-foreground">{emptyText}</p>
      ) : (
        <ul className={GRID_CLASSES}>
          {visibleUsers.map((user) => (
            <li key={`${title}-${user.id}`} className="flex">
              {renderCard ? (
                renderCard(user)
              ) : (
                <SkillCardMock
                  user={user}
                  onDetailsClick={onCardClick}
                  onFavoriteClick={onFavoriteClick}
                  className="w-full"
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ─── Внутренние подкомпоненты ─── */

const ShowAllButton: FC<{ href?: string; onClick?: () => void }> = ({
  href,
  onClick,
}) => {
  const content = (
    <>
      Смотреть все
      <img src={chevronRightIcon} alt="" className="h-4 w-4" />
    </>
  )

  if (href) {
    return (
      <Link to={href} className={SHOW_ALL_BASE_CLASSES}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} className={SHOW_ALL_BASE_CLASSES}>
      {content}
    </button>
  )
}

const CardsSkeleton: FC<{ count: number }> = ({ count }) => (
  <ul className={GRID_CLASSES} aria-hidden="true">
    {Array.from({ length: count }).map((_, i) => (
      <li
        key={`skeleton-${i}`}
        className="h-72 animate-pulse rounded-radius-lg bg-muted/60"
      />
    ))}
  </ul>
)

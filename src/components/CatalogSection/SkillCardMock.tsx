import { FC, useState } from 'react'
import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/lib/utils'
import type { CatalogUser, TagColorKey } from './types'

type Props = {
  user: CatalogUser
  onDetailsClick?: (userId: string) => void
  onFavoriteClick?: (userId: string) => void
  className?: string
}

const MAX_VISIBLE_LEARN_TAGS = 2

const tagBgByKey: Record<TagColorKey, string> = {
  business: 'bg-[var(--color-tag-business)]',
  creativity: 'bg-[var(--color-tag-creativity)]',
  languages: 'bg-[var(--color-tag-languages)]',
  education: 'bg-[var(--color-tag-education)]',
  home: 'bg-[var(--color-tag-home)]',
  health: 'bg-[var(--color-tag-health)]',
  plus: 'bg-[var(--color-tag-plus)]',
}

const Tag: FC<{ label: string; colorKey?: TagColorKey }> = ({ label, colorKey = 'plus' }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full px-3 py-1 text-caption text-foreground',
      tagBgByKey[colorKey],
    )}
  >
    {label}
  </span>
)

export const SkillCardMock: FC<Props> = ({ user, onDetailsClick, onFavoriteClick, className }) => {
  const [isFav, setIsFav] = useState(user.isLiked ?? false)

  const wantsToLearn = Array.isArray(user.wantsToLearn) ? user.wantsToLearn : []
  const visibleLearn = wantsToLearn.slice(0, MAX_VISIBLE_LEARN_TAGS)
  const hiddenCount = wantsToLearn.length - visibleLearn.length

  const canTeach = user.canTeach ?? { title: 'Не указано', colorKey: 'plus' as TagColorKey }

  const handleFavorite = () => {
    setIsFav((prev) => !prev)
    onFavoriteClick?.(user.id)
  }

  const handleDetails = () => onDetailsClick?.(user.id)

  return (
    <article
      className={cn(
        'flex flex-col gap-space-md rounded-radius-lg bg-card p-space-lg shadow-shadow-sm',
        'transition-shadow hover:shadow-shadow-md',
        className,
      )}
      aria-label={`Карточка пользователя ${user.name ?? 'Неизвестно'}`}
    >
      {/* Верх: аватар + имя/город + избранное */}
      <header className="flex items-start justify-between gap-space-sm">
        <div className="flex items-center gap-space-md">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-muted">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name ?? 'Пользователь'}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-h4 font-medium text-muted-foreground">
                {user.name?.charAt(0) ?? '?'}
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <h3 className="text-h3 leading-tight">{user.name ?? 'Аноним'}</h3>
            <span className="caption">
              {user.location ?? 'Город не указан'},{' '}
              {user.age != null ? `${user.age} ${getYearWord(user.age)}` : 'возраст не указан'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={isFav}
          className="rounded-full p-1 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <img
            src={isFav ? '/assets/heart-filled-icon.svg' : '/assets/heart-icon.svg'}
            alt=""
            className="h-5 w-5"
          />
        </button>
      </header>

      {/* Может научить */}
      <section className="flex flex-col gap-space-sm">
        <h4 className="text-h4">Может научить:</h4>
        <div className="flex flex-wrap gap-space-sm">
          <Tag label={canTeach.title} colorKey={canTeach.colorKey ?? 'plus'} />
        </div>
      </section>

      {/* Хочет научиться */}
      <section className="flex flex-col gap-space-sm">
        <h4 className="text-h4">Хочет научиться:</h4>
        <div className="flex flex-wrap gap-space-sm">
          {visibleLearn.map((skill) => {
            const safeSkill = skill ?? { id: 'unknown', title: 'Не указано', colorKey: 'plus' }
            return (
              <Tag
                key={`${user.id}-learn-${safeSkill.id}`}
                label={safeSkill.title}
                colorKey={safeSkill.colorKey ?? 'plus'}
              />
            )
          })}
          {hiddenCount > 0 && <Tag label={`+${hiddenCount}`} colorKey="plus" />}
        </div>
      </section>

      {/* Кнопка */}
      <Button variant="default" className="mt-auto h-11 w-full" onClick={handleDetails}>
        Подробнее
      </Button>
    </article>
  )
}

function getYearWord(age: string): string {
  if (!age || isNaN(parseInt(age, 10))) {
    return 'лет';
  }

  const ageNumber = parseInt(age, 10);
  const mod10 = ageNumber % 10;
  const mod100 = ageNumber % 100;

  if (mod10 === 1 && mod100 !== 11) return 'год';
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return 'года';
  return 'лет';
}

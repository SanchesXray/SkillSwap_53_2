import { useCallback, useEffect, useMemo, useState } from 'react'
import { CatalogSection } from '../CatalogSection'
import type { CatalogUser } from '../CatalogSection/types'
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'

/** Сколько карточек подгружаем за один шаг. По ТЗ #84: 21 (7 рядов × 3). */
const PAGE_SIZE = 21

// Перемешивание массива (из версии Валерии)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

interface RecommendedSectionProps {
  users: CatalogUser[]
  onCardClick?: (userId: string) => void
  onFavoriteClick?: (userId: string) => void
}

export const RecommendedSection = ({
  users,
  onCardClick,
  onFavoriteClick,
}: RecommendedSectionProps) => {
  const [recommendedUsers, setRecommendedUsers] = useState<CatalogUser[]>([])
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  // Перемешиваем и сбрасываем счётчик при изменении users
  useEffect(() => {
    if (!users.length) {
      setRecommendedUsers([])
      setVisibleCount(PAGE_SIZE)
      return
    }
    const shuffled = shuffleArray(users)
    setRecommendedUsers(shuffled)
    setVisibleCount(PAGE_SIZE)
  }, [users])

  const hasMore = visibleCount < recommendedUsers.length

  // Подгрузка следующей "страницы" по 21
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    // Небольшая задержка для плавности UX
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, recommendedUsers.length))
      setIsLoadingMore(false)
    }, 300)
  }, [isLoadingMore, hasMore, recommendedUsers.length])

  // IntersectionObserver триггер
  const triggerRef = useInfiniteScroll({
    hasMore,
    isLoading: isLoadingMore,
    onLoadMore: loadMore,
  })

  const handleLike = onFavoriteClick
    ? async (userId: string) => {
        onFavoriteClick(userId)
      }
    : undefined

  // useMemo, чтобы избежать лишних рендеров при том же массиве
  const visibleUsers = useMemo(
    () => recommendedUsers.slice(0, visibleCount),
    [recommendedUsers, visibleCount],
  )

  return (
    <div className="flex flex-col gap-space-md">
      <CatalogSection
        title="Рекомендуем"
        users={visibleUsers}
        visibleCount={visibleUsers.length}
        emptyText="Пока нет рекомендаций"
        onCardClick={onCardClick}
        onLike={handleLike}
      />

      {/* Триггер бесконечного скролла */}
      {hasMore && (
        <div
          ref={triggerRef}
          className="flex h-16 items-center justify-center"
          aria-hidden="true"
        >
          {isLoadingMore && (
            <span className="text-muted-foreground text-caption">
              Загружаем ещё...
            </span>
          )}
        </div>
      )}
    </div>
  )
}

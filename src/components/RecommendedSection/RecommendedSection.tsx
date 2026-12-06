import { FC, useMemo, useState, useEffect, useCallback } from 'react'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'

const PAGE_SIZE = 21

interface RecommendedSectionProps {
  users: CatalogUser[]
  currentUserId?: string
  onCardClick?: (skillId: string, authorId: string) => void
  onLike?: (userId: string, isLiked: boolean) => Promise<void>
}

export const RecommendedSection: FC<RecommendedSectionProps> = ({
  users,
  currentUserId,
  onCardClick,
  onLike,
}) => {
  // ─── Рекомендации на основе навыков ──────────────────────────
  const recommendedUsers = useMemo(() => {
    if (!currentUserId || !users || users.length === 0) {
      return users || []
    }

    const currentUser = users.find(u => u.id === currentUserId)
    if (!currentUser) {
      return users
    }

    const currentCanTeach = currentUser.canTeach?.title || ''
    const currentWantsToLearn = currentUser.wantsToLearn?.map(s => s.title) || []
    const currentCity = currentUser.location || ''

    const scoredUsers = users
      .filter(user => user.id !== currentUserId)
      .map(user => {
        let score = 0
        const userCanTeach = user.canTeach?.title || ''
        const userWantsToLearn = user.wantsToLearn?.map(s => s.title) || []
        const userCity = user.location || ''

        // 1. Пользователь хочет научиться тому, что я могу научить
        if (userWantsToLearn.includes(currentCanTeach)) {
          score += 50
        }

        // 2. Пользователь может научить тому, что я хочу изучить
        if (currentWantsToLearn.includes(userCanTeach)) {
          score += 50
        }

        // 3. Совпадение по категориям
        const userCategories = user.wantsToLearn?.map(s => s.colorKey || '') || []
        const currentCategories = currentUser.wantsToLearn?.map(s => s.colorKey || '') || []
        const commonCategories = userCategories.filter(c => currentCategories.includes(c))
        score += commonCategories.length * 10

        // 4. Совпадение по городу
        if (currentCity && userCity && currentCity === userCity) {
          score += 40
        }

        return { ...user, score }
      })
      .sort((a, b) => (b.score || 0) - (a.score || 0))

    return scoredUsers
  }, [users, currentUserId])

  // ─── Пагинация (бесконечный скролл) ──────────────────────────
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  // Сбрасываем счётчик при изменении списка пользователей
  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [users])

  const hasMore = visibleCount < recommendedUsers.length

  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, recommendedUsers.length))
      setIsLoadingMore(false)
    }, 300)
  }, [isLoadingMore, hasMore, recommendedUsers.length])

  const triggerRef = useInfiniteScroll({
    hasMore,
    isLoading: isLoadingMore,
    onLoadMore: loadMore,
  })

  // ─── Отображаемые пользователи ────────────────────────────────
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
        onLike={onLike}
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

export default RecommendedSection
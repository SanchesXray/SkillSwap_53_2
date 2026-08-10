import { useEffect, useState } from 'react'
import { CatalogSection } from '../CatalogSection'
import type { CatalogUser } from '../CatalogSection/types'

// Функция для перемешивания массива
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

  useEffect(() => {
    if (!users.length) {
      setRecommendedUsers([])
      return
    }

    // Перемешиваем пользователей и показываем всех
    const shuffled = shuffleArray(users)
    setRecommendedUsers(shuffled)
  }, [users])

  const handleLike = onFavoriteClick
    ? async (userId: string) => {
        onFavoriteClick(userId)
      }
    : undefined

  return (
    <CatalogSection
      title="Рекомендуем"
      users={recommendedUsers}
      visibleCount={recommendedUsers.length}
      emptyText="Пока нет рекомендаций"
      onCardClick={onCardClick}
      onLike={handleLike}
    />
  )
}

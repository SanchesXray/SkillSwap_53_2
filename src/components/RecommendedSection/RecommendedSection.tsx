import { FC, useMemo } from 'react'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'

interface RecommendedSectionProps {
  users: CatalogUser[]
  currentUserId?: string
  onCardClick?: (userId: string) => void
  onLike?: (userId: string, isLiked: boolean) => Promise<void>
}

export const RecommendedSection: FC<RecommendedSectionProps> = ({
  users,
  currentUserId,
  onCardClick,
  onLike,
}) => {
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

  return (
    <CatalogSection
      title="Рекомендуем"
      users={recommendedUsers}
      visibleCount={recommendedUsers.length}
      emptyText="Пока нет рекомендаций"
      onCardClick={onCardClick}
      onLike={onLike}
    />
  )
}

export default RecommendedSection
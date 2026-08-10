import { useMemo, useState } from 'react'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'

<<<<<<< HEAD
interface PopularSectionProps {
  users: CatalogUser[]
  onCardClick?: (userId: string) => void
  onLike?: (userId: string, isLiked: boolean) => Promise<void>
=======
function toCatalogUser(user: SafeUser): CatalogUser | null {
  if (!user.skillCanTeach) {
    return null
  }

  return {
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl || '/default-avatar.png',
    location: user.location?.split(',')[0]?.trim() || 'Город не указан',
    age: user.age || 'Возраст не указан',

    gender: user.gender || 'Не указан',
    likeCount: user.likeCount || 0,
    aboutMe: user.aboutMe || '',
    email: user.email || '',
    isLiked: user.isLiked || false,

    skillCanTeach: user.skillCanTeach,
    subcategoriesWantToLearn: user.subcategoriesWantToLearn || [],
    favouriteSkills: user.favouriteSkills || [],

    canTeach: user.skillCanTeach ? {
    id: user.skillCanTeach.id,
    title: user.skillCanTeach.name,
  } : { id: '0', title: 'Не указано' },

    wantsToLearn: (user.subcategoriesWantToLearn || []).map((skill) => ({
    id: skill.id,
    title: skill.name,
  })),
  }
>>>>>>> develop
}

export function PopularSection({ 
  users, 
  onCardClick, 
  onLike 
}: PopularSectionProps) {
  const [isLoading] = useState(false)
  const [error] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  const popularUsers = useMemo(
    () =>
      [...users].sort((a, b) => b.likeCount - a.likeCount),
    [users],
  )

  const visibleCount = showAll ? popularUsers.length : 3

  return (
    <CatalogSection
      title="Популярное"
      users={popularUsers}
      visibleCount={visibleCount}
      isLoading={isLoading}
      emptyText={error ?? 'Популярных пользователей пока нет'}
      onShowAll={!showAll && popularUsers.length > 3 ? () => setShowAll(true) : undefined}
      onCardClick={onCardClick}
      onLike={onLike}
    />
  )
}
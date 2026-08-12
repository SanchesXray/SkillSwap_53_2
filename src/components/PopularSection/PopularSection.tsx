import { useMemo, useState } from 'react'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'

interface PopularSectionProps {
  users: CatalogUser[]
  onCardClick?: (skillId: string, authorId: string) => void
  onLike?: (userId: string, isLiked: boolean) => Promise<void>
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
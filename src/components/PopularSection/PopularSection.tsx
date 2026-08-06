import { useEffect, useMemo, useState } from 'react'

import { getUsers } from '@/api/userApi'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'
import type { SafeUser } from '@/shared/types'

function toCatalogUser(user: SafeUser): CatalogUser | null {
  if (!user.skillCanTeach) {
    return null
  }

  return {
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl || null,
    city: user.location?.split(',')[0]?.trim() || 'Город не указан',
    age: Number.parseInt(user.age, 10) || 0,

    canTeach: {
      id: user.skillCanTeach.id,
      title: user.skillCanTeach.name,
    },

    wantsToLearn: user.subcategoriesWantToLearn.map((skill) => ({
      id: skill.id,
      title: skill.name,
    })),

    isFavorite: user.isLiked,
  }
}

export function PopularSection() {
  const [users, setUsers] = useState<SafeUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    let isCancelled = false

    async function loadUsers() {
      try {
        const loadedUsers = await getUsers()

        if (!isCancelled) {
          setUsers(loadedUsers)
        }
      } catch {
        if (!isCancelled) {
          setError('Не удалось загрузить популярных пользователей')
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      isCancelled = true
    }
  }, [])

  const popularUsers = useMemo(
    () =>
      [...users]
        .sort((a, b) => b.likeCount - a.likeCount)
        .map(toCatalogUser)
        .filter((user): user is CatalogUser => user !== null),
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
    />
  )
}

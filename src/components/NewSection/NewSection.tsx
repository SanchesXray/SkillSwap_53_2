import { CatalogSection } from '../CatalogSection'
import { getNewestUsers } from '@/api/userApi'
import { useEffect, useState } from 'react'
import type { CatalogUser } from '../CatalogSection/types'
import type { SafeUser } from '@/shared/types'

interface NewSectionProps {
  initialCount: number
  maxCount: number
  onCardClick?: (skillId: string, authorId: string) => void
  onLike?: (userId: string, isLiked: boolean) => Promise<void>
}

export function NewSection({ initialCount, maxCount, onCardClick, onLike }: NewSectionProps) {
  const [users, setUsers] = useState<SafeUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [count, setCount] = useState(initialCount)

  useEffect(() => {
    let cancelled = false

    async function loadUsers() {
      setIsLoading(true)
      try {
        const loadedUsers = await getNewestUsers(maxCount)
        if (!cancelled) setUsers(loadedUsers)
      } catch {
        if (!cancelled) setUsers([])
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    loadUsers()

    return () => {
      cancelled = true
    }
  }, [maxCount])

  const newestUsers = users as unknown as CatalogUser[]

  const onShowAll = () => {
    setCount(maxCount)
  }

  return (
    <CatalogSection
      title="Новое"
      visibleCount={count}
      users={newestUsers}
      isLoading={isLoading}
      onCardClick={onCardClick}
      onLike={onLike}
      onShowAll={onShowAll}
    />
  )
}

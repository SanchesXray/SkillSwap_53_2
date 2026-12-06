import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'
import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toggleLike, getUsers } from '@/api/userApi'

export default function FavoritesPage() {
  const [isLoading] = useState(false)
  const [error] = useState<string | null>(null)
  const [users, setUsers] = useState<CatalogUser[]>([])
  const navigate = useNavigate()

  const favoritesUsers = useMemo(
    () =>
      users
        .filter(user => user.isLiked)
        .sort((a, b) => b.likeCount - a.likeCount),
    [users],
  )

  const handleCardClick = (skillId: string, authorId?: string) => {
    const search = authorId ? `?authorId=${encodeURIComponent(authorId)}` : ''
    navigate(`/skill/${skillId}${search}`)
  }

  const handleLike = async (userId: string, isLiked: boolean): Promise<void> => {
    try {
      await toggleLike(userId, isLiked)
      
      setUsers(prev => prev.map(user =>
        user.id === userId
          ? {
              ...user,
              isLiked,
              likeCount: isLiked ? (user.likeCount || 0) + 1 : (user.likeCount || 0) - 1
            }
          : user
      ))
    } catch (error) {
      console.error('Ошибка лайка:', error)
    }
  }

  useEffect(() => {
      const loadData = async () => {
        try {
          const data = await getUsers()
          setUsers(data)
        } catch (error) {
          console.error('Ошибка загрузки:', error)
        }
      }
      loadData()
    }, [])
  return (
    <main>
      <CatalogSection
        title="Избранное"
        users={favoritesUsers}
        visibleCount={favoritesUsers.length}
        isLoading={isLoading}
        emptyText={error ?? 'Избранных пользователей пока нет'}
        onCardClick={handleCardClick}
        onLike={handleLike}
      />
    </main>
  )
}

import { useEffect, useState } from 'react'
import { FilterBlock } from '@/components/FilterBlock'
import { RecommendedSection } from '@/components/RecommendedSection/RecommendedSection'
import { PopularSection } from '@/components/PopularSection/PopularSection'
import type { CatalogUser } from '@/components/CatalogSection/types'
import { toggleLike, getUsers, getCurrentUserId } from '@/api/userApi'
import { NewSection } from '@/components/NewSection'

export default function CatalogPage() {
  const [users, setUsers] = useState<CatalogUser[]>([])
  const currentUserId = getCurrentUserId()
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

  const handleCardClick = (userId: string) => {
    console.log(`Переход в профиль пользователя: ${userId}`)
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

  return (
    <main 
      className="
        flex-1 
        grid 
        grid-cols-[300px_1fr] 
        lg:grid-cols-[360px_1fr] 
        gap-space-xl 
        px-6 
        lg:pr-9
      "
    >
      <aside>
        <FilterBlock />
      </aside>

      <section className="py-space-xl space-y-10">
        <PopularSection
          users={users}
          onCardClick={handleCardClick}
          onLike={handleLike}
        />

        <NewSection
          initialCount={3}
          maxCount={6}
          onCardClick={handleCardClick}
          onLike={handleLike}
        />

        <RecommendedSection
          users={users}
          currentUserId={currentUserId}
          onCardClick={handleCardClick}
          onLike={handleLike}
        />
      </section>
    </main>
  )
}
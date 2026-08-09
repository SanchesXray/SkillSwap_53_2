import { useEffect, useState } from 'react'
import { FilterBlock } from '@/components/FilterBlock'
import { RecommendedSection } from '@/components/RecommendedSection/RecommendedSection'
import type { CatalogUser } from '@/components/CatalogSection/types'
import { NewSection } from '@/components/NewSection'

const fetchUsers = async (): Promise<CatalogUser[]> => {
  const res = await fetch('http://localhost:3001/api/users')
  if (!res.ok) throw new Error(`Не удалось загрузить пользователей: ${res.status}`)
  const data = await res.json()
  return Array.isArray(data) ? data : data.users || []
}

export default function CatalogPage() {
  const [users, setUsers] = useState<CatalogUser[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchUsers()
        console.log('Данные получены:', data)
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

  const handleFavoriteClick = (userId: string) => {
    console.log(`Пользователь ${userId} добавлен в избранное`)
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

      <section className="py-space-xl">
        <NewSection
          initialCount={3}
          maxCount={6}
          onCardClick={handleCardClick}
        />
        {/* Блок "Рекомендуем" */}
        <RecommendedSection
          users={users}
          onCardClick={handleCardClick}
          onFavoriteClick={handleFavoriteClick}
        />
      </section>
    </main>
  )
}

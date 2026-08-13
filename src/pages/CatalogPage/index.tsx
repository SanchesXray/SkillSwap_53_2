import { useEffect, useMemo, useState } from 'react'
import { FilterBlock } from '@/components/FilterBlock'
import { RecommendedSection } from '@/components/RecommendedSection/RecommendedSection'
import { PopularSection } from '@/components/PopularSection/PopularSection'
import type { CatalogUser } from '@/components/CatalogSection/types'
import { toggleLike, getUsers, getCurrentUserId } from '@/api/userApi'
import { NewSection } from '@/components/NewSection'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Filters } from '@/shared/types'
import { AppDispatch } from '@/store'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { FilteredResultsSection } from '@/components/FilteredResultsSection'
import { getAllUsers, getUsersSelector } from '@/entities/users/model/usersSlice'
import { filterUsers } from '@/utils/filterUtils'
import { FilterItem } from '@/components/FilteredResultsSection'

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

  const navigate = useNavigate()

  const handleCardClick = (skillId: string, authorId?: string) => {
    const search = authorId ? `?authorId=${encodeURIComponent(authorId)}` : ''
    navigate(`/skill/${skillId}${search}`)
  }

  const handleLike = async (userId: string, isLiked: boolean): Promise<void> => {
    try {
      await toggleLike(userId, isLiked)

      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? {
                ...user,
                isLiked,
                likeCount: isLiked ? (user.likeCount || 0) + 1 : (user.likeCount || 0) - 1,
              }
            : user,
        ),
      )
    } catch (error) {
      console.error('Ошибка лайка:', error)
    }
  }

  const [searchParams, setSearchParams] = useSearchParams()
  const filters: Filters = useMemo(
    () => ({
      role: (searchParams.get('role') as Filters['role']) || 'all', //приводим тип к одному из допустимых значений из RoleOption (если значение не соответствует сработает 'all')
      gender: (searchParams.get('gender') as Filters['gender']) || 'any',
      categories: searchParams.get('categories')?.split(',').filter(Boolean) || [], //получили строку из URL, преобразовали в массив, filter(Boolean) - удалил пустые строки ''
      cities: searchParams.get('cities')?.split(',').filter(Boolean) || [],
      query: searchParams.get('query') || '',
    }),
    [searchParams],
  )

  /**updateFilters обновляет фильтры, преобразует значения в строку для URL
   * дженерик <K extends keyof Filters> - наследуем ключи из типа фильтров, ключи строго такие же как в Filters
   * @param key - должен быть одним из ключей Filters
   * @param value - значение для ключа, должно строго соответствовать его типу
   * @returns строку для URL
   */
  const updateFilters = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setSearchParams((prev) => {
      const urlValue = Array.isArray(value) ? value.join(',') : String(value)
      if (!urlValue || urlValue === 'all' || urlValue === 'any') {
        prev.delete(key)
      } else {
        prev.set(key, urlValue)
      }
      return prev
    })
  }

  const dispatch: AppDispatch = useAppDispatch()
  useEffect(() => {
    //мы же со стором работаем?
    dispatch(getAllUsers())
  }, [dispatch])
  const allUsers = useAppSelector(getUsersSelector)
  const isActiveFilters =
    filters.role !== 'all' ||
    filters.gender !== 'any' ||
    filters.categories.length > 0 ||
    filters.cities.length > 0 ||
    filters.query.trim() !== ''
  const filteredUsers = filterUsers(allUsers, filters)
  //для сортировки
  const [sort, setSort] = useState<'new' | 'old'>('new')
  const toggleSort = () => {
    setSort((prev) => (prev === 'new' ? 'old' : 'new'))
  }
  const sortedFilteredUsers = [...filteredUsers].sort((a, b) => {
    const aDate = new Date(a.dateRegistration ?? Date.now()).getTime()
    const bDate = new Date(b.dateRegistration ?? Date.now()).getTime()
    return sort === 'new' ? bDate - aDate : aDate - bDate
  })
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
        <FilterBlock filters={filters} onUpdateFilter={updateFilters} />
      </aside>
      {isActiveFilters ? (
        <section>
          <div className="mb-4">
            <FilterItem filters={filters} onResetFilter={updateFilters} />
          </div>
          <FilteredResultsSection
            filteredUsers={sortedFilteredUsers}
            onCardClick={handleCardClick}
            onLike={handleLike}
            sort={sort}
            onSortToggle={toggleSort}
          />
        </section>
      ) : (
        <section className="py-space-xl space-y-10">
          <PopularSection users={users} onCardClick={handleCardClick} onLike={handleLike} />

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
      )}
    </main>
  )
}

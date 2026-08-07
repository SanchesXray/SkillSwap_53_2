import { useCallback, useEffect, useMemo, useState } from 'react'

import { getUsers } from '@/api/userApi'
import { CatalogSection, type CatalogUser } from '@/components/CatalogSection'
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'
import type { SafeUser } from '@/shared/types'

/** Сколько карточек подгружаем за один шаг. По ТЗ: 21 (7 рядов × 3). */
const PAGE_SIZE = 21

function toCatalogUser(user: SafeUser): CatalogUser | null {
  if (!user.skillCanTeach) {
    return null
  }

  return {
    // Поля из UserCardUser (унаследовано через extends)
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl,
    location: user.location,
    age: user.age,
    gender: user.gender,
    likeCount: user.likeCount,
    aboutMe: user.aboutMe,
    email: user.email,
    skillCanTeach: user.skillCanTeach,
    subcategoriesWantToLearn: user.subcategoriesWantToLearn,
    favouriteSkills: user.favouriteSkills,
    isLiked: user.isLiked,

    // Поля из самого CatalogUser
    city: user.location?.split(',')[0]?.trim() || 'Город не указан',
    canTeach: {
      id: user.skillCanTeach.id,
      title: user.skillCanTeach.name,
    },
    wantsToLearn: user.subcategoriesWantToLearn.map((skill) => ({
      id: skill.id,
      title: skill.name,
    })),
  }
}

export function RecommendedSection() {
  const [allUsers, setAllUsers] = useState<SafeUser[]>([])
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Первичная загрузка всех пользователей
  useEffect(() => {
    let isCancelled = false

    async function loadUsers() {
      try {
        const loaded = await getUsers()
        if (!isCancelled) {
          setAllUsers(loaded)
        }
      } catch {
        if (!isCancelled) {
          setError('Не удалось загрузить рекомендации')
        }
      } finally {
        if (!isCancelled) {
          setIsInitialLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      isCancelled = true
    }
  }, [])

  // Преобразуем в формат CatalogUser
  const recommendedUsers = useMemo(
    () =>
      allUsers
        .map(toCatalogUser)
        .filter((user): user is CatalogUser => user !== null),
    [allUsers],
  )

  const hasMore = visibleCount < recommendedUsers.length

  // Подгрузка следующей "страницы"
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    // Имитация задержки, чтобы UX ощущался (когда бэк будет — уберём)
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, recommendedUsers.length))
      setIsLoadingMore(false)
    }, 300)
  }, [isLoadingMore, hasMore, recommendedUsers.length])

  // Хук IntersectionObserver
  const triggerRef = useInfiniteScroll({
    hasMore,
    isLoading: isLoadingMore,
    onLoadMore: loadMore,
  })

  return (
    <div className="flex flex-col gap-space-md">
      <CatalogSection
        title="Рекомендуем"
        users={recommendedUsers}
        visibleCount={visibleCount}
        isLoading={isInitialLoading}
        emptyText={error ?? 'Рекомендаций пока нет'}
      />

      {/* Триггер бесконечного скролла */}
      {hasMore && (
        <div
          ref={triggerRef}
          className="flex h-16 items-center justify-center"
          aria-hidden="true"
        >
          {isLoadingMore && (
            <span className="text-muted-foreground text-caption">
              Загружаем ещё...
            </span>
          )}
        </div>
      )}
    </div>
  )
}

import { describe, it, expect } from 'vitest'
import { filterUsers } from './filterUtils'
import type { CatalogUser } from '@/components/CatalogSection'
import type { Filters } from '@/shared/types'

const createUser = (id: string, location: string): CatalogUser =>
  ({
    id,
    name: `Пользователь ${id}`,
    avatarUrl: '/avatar.png',
    location,
    age: '30',
    gender: 'Мужской',
    likeCount: 0,
    aboutMe: '',
    email: `user${id}@mail.ru`,
    skillCanTeach: null,
    subcategoriesWantToLearn: [],
    favouriteSkills: [],
    canTeach: { id: 's1', title: 'Игра на барабанах' },
    wantsToLearn: [],
  }) as CatalogUser

const baseFilters: Filters = { role: 'all', gender: 'any', categories: [], cities: [] }

describe('filterUsers — фильтр по городам', () => {
  const users = [
    createUser('1', 'Томск, Россия'),
    createUser('2', 'Москва, Россия'),
    createUser('3', 'Санкт-Петербург'),
  ]

  it('находит пользователей, у которых в location указан город со страной', () => {
    const result = filterUsers(users, { ...baseFilters, cities: ['Томск'] })

    expect(result.map((user) => user.id)).toEqual(['1'])
  })

  it('поддерживает выбор нескольких городов', () => {
    const result = filterUsers(users, { ...baseFilters, cities: ['Томск', 'Санкт-Петербург'] })

    expect(result.map((user) => user.id)).toEqual(['1', '3'])
  })

  it('возвращает всех пользователей, если города не выбраны', () => {
    expect(filterUsers(users, baseFilters)).toHaveLength(users.length)
  })

  it('отсеивает пользователей из других городов', () => {
    expect(filterUsers(users, { ...baseFilters, cities: ['Казань'] })).toEqual([])
  })
})

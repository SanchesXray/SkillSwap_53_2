import { describe, expect, it } from 'vitest'
import { filterUsers } from './filterUtils'
import type { CatalogUser } from '@/components/CatalogSection'
import type { Filters, Skill } from '@/shared/types'

const makeSkill = (name: string, category: string): Skill => ({
  id: name,
  name,
  description: '',
  type: 'learn',
  category,
  tags: [],
  images: [],
  imageUrl: null,
  authorId: '',
  createdAt: '2026-01-01T00:00:00.000Z',
})

const makeUser = (id: string, canTeach: Skill | null, wantToLearn: Skill[]): CatalogUser =>
  ({
    id,
    name: `Пользователь ${id}`,
    avatarUrl: '',
    location: 'Москва, Россия',
    age: '30 лет',
    gender: 'Мужской',
    likeCount: 0,
    aboutMe: '',
    email: `${id}@mail.ru`,
    skillCanTeach: canTeach,
    subcategoriesWantToLearn: wantToLearn,
    favouriteSkills: [],
  }) as unknown as CatalogUser

const teacher = makeUser('1', makeSkill('Французский', 'Иностранные языки'), [
  makeSkill('Йога', 'Здоровье и лайфстайл'),
])
const learner = makeUser('2', makeSkill('Медитация', 'Здоровье и лайфстайл'), [
  makeSkill('Французский', 'Иностранные языки'),
])
const other = makeUser('3', makeSkill('Тайм-менеджмент', 'Бизнес и карьера'), [])

const users = [teacher, learner, other]

const baseFilters: Filters = {
  role: 'all',
  gender: 'any',
  categories: [],
  cities: [],
  query: '',
}

describe('filterUsers — поиск по названию навыка', () => {
  it('возвращает всех пользователей при пустом запросе', () => {
    expect(filterUsers(users, baseFilters)).toHaveLength(3)
  })

  it('находит пользователей и по навыку "могу научить", и по "хочу научиться"', () => {
    const result = filterUsers(users, { ...baseFilters, query: 'Французский' })

    expect(result.map((user) => user.id)).toEqual(['1', '2'])
  })

  it('ищет без учёта регистра, пробелов по краям и буквы ё', () => {
    const result = filterUsers(users, { ...baseFilters, query: '  ЙОГА ' })

    expect(result.map((user) => user.id)).toEqual(['1'])
    expect(
      filterUsers([makeUser('4', makeSkill('Ёга', 'Здоровье'), [])], {
        ...baseFilters,
        query: 'ега',
      }),
    ).toHaveLength(1)
  })

  it('ищет по части названия навыка', () => {
    const result = filterUsers(users, { ...baseFilters, query: 'франц' })

    expect(result).toHaveLength(2)
  })

  it('ищет по названию категории навыка', () => {
    const result = filterUsers(users, { ...baseFilters, query: 'Бизнес и карьера' })

    expect(result.map((user) => user.id)).toEqual(['3'])
  })

  it('с ролью "Хочу научиться" ищет только среди навыков "Могу научить"', () => {
    const result = filterUsers(users, { ...baseFilters, role: 'learn', query: 'Французский' })

    expect(result.map((user) => user.id)).toEqual(['1'])
  })

  it('с ролью "Могу научить" ищет только среди желаемых навыков', () => {
    const result = filterUsers(users, { ...baseFilters, role: 'teach', query: 'Французский' })

    expect(result.map((user) => user.id)).toEqual(['2'])
  })

  it('возвращает пустой массив, если навык не найден', () => {
    expect(filterUsers(users, { ...baseFilters, query: 'Кулинария' })).toEqual([])
  })

  it('учитывает поиск вместе с остальными фильтрами', () => {
    const result = filterUsers(users, {
      ...baseFilters,
      query: 'Французский',
      gender: 'female',
    })

    expect(result).toEqual([])
  })
})

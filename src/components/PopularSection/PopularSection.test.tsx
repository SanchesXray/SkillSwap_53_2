import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { SafeUser, Skill } from '@/shared/types'

import { getUsers } from '@/api/userApi'

import { PopularSection } from './PopularSection'
import { calculateAge } from '@/utils/dateUtils'

vi.mock('@/api/userApi', () => ({
  getUsers: vi.fn(),
}))

function makeSkill(id: string, name: string): Skill {
  return {
    id,
    name,
    description: '',
    type: 'teach',
    category: 'Тест',
    tags: [],
    imageUrl: null,
    authorId: 'test-author',
    createdAt: '2026-01-01',
  }
}

function makeUser(id: string, name: string, likeCount: number): SafeUser {
  const birthDate = '1995-06-15' // TODO добавляем дату рождения
  const age = calculateAge(birthDate) // TODO "29 лет"
  return {
    id,
    name,
    likeCount,
    avatarUrl: '',
    location: 'Москва',
    age,
    birthDate,
    gender: 'Мужской',
    skillCanTeach: makeSkill(`teach-${id}`, 'Тестовый навык'),
    subcategoriesWantToLearn: [makeSkill(`learn-${id}`, 'Другой навык')],
    images: [],
    likedBy: [],
    dateRegistration: '2026-01-01',
    aboutMe: '',
    favouriteSkills: [],
    email: `${id}@example.com`,
    isLiked: false,
  }
}

const mockedGetUsers = vi.mocked(getUsers)

describe('PopularSection', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('показывает трёх пользователей с наибольшим количеством лайков', async () => {
    mockedGetUsers.mockResolvedValue([
      makeUser('4', 'Четвёртое имя', 10),
      makeUser('2', 'Второе имя', 80),
      makeUser('1', 'Имя самого популярного', 100),
      makeUser('3', 'Третье имя', 50),
    ])

    render(
      <MemoryRouter>
        <PopularSection />
      </MemoryRouter>
    )

    const userHeadings = await screen.findAllByRole('heading', { level: 3 })

    expect(userHeadings.map((heading) => heading.textContent)).toEqual([
      'Имя самого популярного',
      'Второе имя',
      'Третье имя',
    ])

    expect(screen.queryByText('Четвёртое имя')).not.toBeInTheDocument()
  })
})

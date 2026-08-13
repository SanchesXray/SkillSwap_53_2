import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { PopularSection } from './PopularSection'
import type { CatalogUser } from '@/components/CatalogSection/types'

const makeUser = (id: string, name: string, likeCount: number): CatalogUser => ({
  id,
  name,
  avatarUrl: '/default-avatar.png',
  location: 'Москва',
  age: '30 лет',
  gender: 'Мужской',
  likeCount,
  aboutMe: '',
  email: `${id}@example.com`,
  isLiked: false,
  skillCanTeach: {
    id: '14',
    images: [],
    name: 'Тестовый навык',
    description: '',
    type: 'teach',
    category: '',
    tags: [],
    imageUrl: null,
    authorId: id,
    createdAt: '',
  },
  subcategoriesWantToLearn: [],
  favouriteSkills: [],
  canTeach: { id: '0', title: 'Не указано' },
  wantsToLearn: [],
})

describe('PopularSection', () => {
  const mockOnCardClick = vi.fn()

  it('показывает трёх пользователей с наибольшим количеством лайков', () => {
    const users: CatalogUser[] = [
      makeUser('4', 'Четвёртое имя', 10),
      makeUser('2', 'Второе имя', 80),
      makeUser('1', 'Имя самого популярного', 100),
      makeUser('3', 'Третье имя', 50),
    ]

    render(
      <MemoryRouter>
        <PopularSection users={users} />
      </MemoryRouter>
    )

    expect(screen.getByText('Имя самого популярного')).toBeInTheDocument()
    expect(screen.getByText('Второе имя')).toBeInTheDocument()
    expect(screen.getByText('Третье имя')).toBeInTheDocument()
    expect(screen.queryByText('Четвёртое имя')).not.toBeInTheDocument()
  })

  it('показывает "Популярных пользователей пока нет" если users пустой', () => {
    render(
      <MemoryRouter>
        <PopularSection users={[]} />
      </MemoryRouter>
    )

    expect(screen.getByText('Популярных пользователей пока нет')).toBeInTheDocument()
  })

  it('показывает всех пользователей после клика на "Смотреть все"', () => {
    const users: CatalogUser[] = [
      makeUser('1', 'Первый', 100),
      makeUser('2', 'Второй', 90),
      makeUser('3', 'Третий', 80),
      makeUser('4', 'Четвёртый', 70),
    ]

    render(
      <MemoryRouter>
        <PopularSection users={users} />
      </MemoryRouter>
    )

    expect(screen.queryByText('Четвёртый')).not.toBeInTheDocument()

    const showAllButton = screen.getByText('Смотреть все')
    fireEvent.click(showAllButton)

    expect(screen.getByText('Четвёртый')).toBeInTheDocument()
  })

  it('вызывает onCardClick при клике на кнопку "Подробнее"', () => {
    const users: CatalogUser[] = [
      makeUser('1', 'Пользователь', 100),
    ]

    render(
      <MemoryRouter>
        <PopularSection
          users={users}
          onCardClick={mockOnCardClick}
        />
      </MemoryRouter>
    )

    const detailsButton = screen.getByText('Подробнее')
    fireEvent.click(detailsButton)

    expect(mockOnCardClick).toHaveBeenCalledWith('14', '1')
  })
})

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RecommendedSection } from './RecommendedSection'
import type { CatalogUser } from '@/components/CatalogSection/types'

vi.mock('@/shared/hooks/useInfiniteScroll', () => ({
  useInfiniteScroll: vi.fn(() => ({
    triggerRef: { current: null },
  })),
}))

const makeUser = (id: string, name: string, canTeach: string, wantsToLearn: string[]): CatalogUser => ({
  id,
  name,
  avatarUrl: '/avatar.png',
  location: 'Москва',
  age: '30 лет',
  gender: 'Мужской',
  likeCount: 0,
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
  canTeach: { id: '0', title: canTeach },
  wantsToLearn: wantsToLearn.map(title => ({ id: '0', title,  images: [] })),
})

describe('RecommendedSection', () => {
  const mockOnCardClick = vi.fn()
  const mockOnLike = vi.fn()

  it('показывает рекомендации на основе совпадений навыков', () => {
    const currentUser: CatalogUser = {
      ...makeUser('current', 'Текущий', 'JavaScript', ['Python']),
      id: 'current',
    }

    const users: CatalogUser[] = [
      currentUser,
      makeUser('1', 'Иван (совпадает)', 'Python', ['JavaScript']),
      makeUser('2', 'Петр (не совпадает)', 'Java', ['C++']),
    ]

    render(
      <MemoryRouter>
        <RecommendedSection
          users={users}
          currentUserId="current"
          onCardClick={mockOnCardClick}
          onLike={mockOnLike}
        />
      </MemoryRouter>
    )

    expect(screen.queryByText('Текущий')).not.toBeInTheDocument()
    expect(screen.getByText('Иван (совпадает)')).toBeInTheDocument()
  })

  it('показывает "Пока нет рекомендаций" если список пуст', () => {
    render(
      <MemoryRouter>
        <RecommendedSection users={[]} />
      </MemoryRouter>
    )

    expect(screen.getByText('Пока нет рекомендаций')).toBeInTheDocument()
  })

  it('показывает всех пользователей если нет currentUserId', () => {
    const users: CatalogUser[] = [
      makeUser('1', 'Первый', 'JavaScript', ['Python']),
      makeUser('2', 'Второй', 'Python', ['React']),
    ]

    render(
      <MemoryRouter>
        <RecommendedSection users={users} />
      </MemoryRouter>
    )

    expect(screen.getByText('Первый')).toBeInTheDocument()
    expect(screen.getByText('Второй')).toBeInTheDocument()
  })

  it('вызывает onCardClick при клике на кнопку "Подробнее"', () => {
    const users: CatalogUser[] = [
      makeUser('1', 'Пользователь', 'JavaScript', ['Python']),
    ]

    render(
      <MemoryRouter>
        <RecommendedSection
          users={users}
          onCardClick={mockOnCardClick}
        />
      </MemoryRouter>
    )

    const detailsButton = screen.getByText('Подробнее')
    fireEvent.click(detailsButton)

    expect(mockOnCardClick).toHaveBeenCalledTimes(1)
    expect(mockOnCardClick).toHaveBeenCalledWith('14', '1')
  })
})
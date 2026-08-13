import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CatalogSection } from './CatalogSection'
import type { CatalogUser } from './types'

const createMockUser = (overrides: Partial<CatalogUser> = {}): CatalogUser => ({
  id: '1',
  name: 'Иван',
  avatarUrl: '/avatar.png',
  location: 'Санкт-Петербург',
  age: '34',
  gender: 'Мужской',
  likeCount: 10,
  aboutMe: 'О себе',
  email: 'ivan@mail.ru',
  isLiked: false,
  skillCanTeach: {
    id: 's1',
    name: 'Игра на барабанах',
    description: '',
    images: [],
    type: 'teach' as const,
    category: 'creativity',
    tags: [],
    imageUrl: null,
    authorId: '1',
    createdAt: new Date().toISOString(),
  },
  subcategoriesWantToLearn: [
    { id: 'l1', name: 'Тайм менеджмент', description: '', images: [], type: 'learn' as const, category: 'business', tags: [], imageUrl: null, authorId: '1', createdAt: new Date().toISOString() },
    { id: 'l2', name: 'Медитация', description: '',  images: [], type: 'learn' as const, category: 'health', tags: [], imageUrl: null, authorId: '1', createdAt: new Date().toISOString() },
    { id: 'l3', name: 'Йога', description: '',  images: [], type: 'learn' as const, category: 'health', tags: [], imageUrl: null, authorId: '1', createdAt: new Date().toISOString() },
    { id: 'l4', name: 'Английский', description: '',  images: [], type: 'learn' as const, category: 'languages', tags: [], imageUrl: null, authorId: '1', createdAt: new Date().toISOString() },
  ],
  favouriteSkills: [],
  canTeach: {
    id: 's1',
    title: 'Игра на барабанах',
    colorKey: 'creativity',
  },
  wantsToLearn: [
    { id: 'l1', title: 'Тайм менеджмент', colorKey: 'business' },
    { id: 'l2', title: 'Медитация', colorKey: 'health' },
    { id: 'l3', title: 'Йога', colorKey: 'health' },
    { id: 'l4', title: 'Английский', colorKey: 'languages' },
  ],
  ...overrides,
})

const mockUsers: CatalogUser[] = [
  createMockUser(),
  createMockUser({
    id: '2',
    name: 'Анна',
    location: 'Казань',
    age: '26',
    isLiked: true,
    wantsToLearn: [{ id: 'l1', title: 'Тайм менеджмент', colorKey: 'business' }],
  }),
]

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>)

describe('CatalogSection', () => {
  it('рендерит заголовок', () => {
    renderWithRouter(<CatalogSection title="Популярное" users={mockUsers} />)
    expect(screen.getByRole('heading', { name: 'Популярное' })).toBeInTheDocument()
  })

  it('показывает карточки пользователей', () => {
    renderWithRouter(<CatalogSection title="Популярное" users={mockUsers} />)
    expect(screen.getByText('Иван')).toBeInTheDocument()
    expect(screen.getByText('Анна')).toBeInTheDocument()
  })

  it('ограничивает количество карточек visibleCount', () => {
    renderWithRouter(
      <CatalogSection title="Популярное" users={mockUsers} visibleCount={1} />,
    )
    expect(screen.getByText('Иван')).toBeInTheDocument()
    expect(screen.queryByText('Анна')).not.toBeInTheDocument()
  })

  it('показывает "+N" для скрытых тегов "хочет научиться"', () => {
    const userWithManySkills = createMockUser({
      wantsToLearn: [
        { id: 'l1', title: 'Тайм менеджмент', colorKey: 'business' },
        { id: 'l2', title: 'Медитация', colorKey: 'health' },
        { id: 'l3', title: 'Йога', colorKey: 'health' },
        { id: 'l4', title: 'Английский', colorKey: 'languages' },
      ],
    })

    renderWithRouter(<CatalogSection title="Популярное" users={[userWithManySkills]} />)
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('показывает пустой стейт, если нет пользователей', () => {
    renderWithRouter(
      <CatalogSection title="Популярное" users={[]} emptyText="Нет данных" />,
    )
    expect(screen.getByText('Нет данных')).toBeInTheDocument()
  })

  it('вызывает onShowAll по клику на "Смотреть все"', () => {
    const onShowAll = vi.fn()
    renderWithRouter(
      <CatalogSection title="Популярное" users={mockUsers} onShowAll={onShowAll} />,
    )
    fireEvent.click(screen.getByText('Смотреть все'))
    expect(onShowAll).toHaveBeenCalledTimes(1)
  })

  it('рендерит "Смотреть все" как ссылку, если передан showAllHref', () => {
    renderWithRouter(
      <CatalogSection
        title="Популярное"
        users={mockUsers}
        showAllHref="/catalog/popular"
      />,
    )
    const link = screen.getByRole('link', { name: /смотреть все/i })
    expect(link).toHaveAttribute('href', '/catalog/popular')
  })

  it('поддерживает кастомный renderCard', () => {
    renderWithRouter(
      <CatalogSection
        title="Популярное"
        users={mockUsers}
        renderCard={(u) => <div data-testid="custom-card">{u.name}</div>}
      />,
    )
    expect(screen.getAllByTestId('custom-card')).toHaveLength(2)
  })

  it('показывает скелетоны при isLoading', () => {
    const { container } = renderWithRouter(
      <CatalogSection title="Популярное" users={[]} isLoading visibleCount={3} />,
    )
    const skeletons = container.querySelectorAll('.animate-pulse')
    expect(skeletons).toHaveLength(3)
  })
})
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CatalogSection } from './CatalogSection'
import type { CatalogUser } from './types'

const mockUsers: CatalogUser[] = [
  {
    id: '1',
    name: 'Иван',
    avatarUrl: null,
    city: 'Санкт-Петербург',
    age: 34,
    canTeach: { id: 's1', title: 'Игра на барабанах', colorKey: 'creativity' },
    wantsToLearn: [
      { id: 'l1', title: 'Тайм менеджмент' },
      { id: 'l2', title: 'Медитация' },
      { id: 'l3', title: 'Йога' },
      { id: 'l4', title: 'Английский' },
    ],
  },
  {
    id: '2',
    name: 'Анна',
    avatarUrl: null,
    city: 'Казань',
    age: 26,
    canTeach: { id: 's2', title: 'Английский язык', colorKey: 'languages' },
    wantsToLearn: [{ id: 'l1', title: 'Тайм менеджмент' }],
  },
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
    renderWithRouter(<CatalogSection title="Популярное" users={[mockUsers[0]]} />)
    // По умолчанию видно 2, у Ивана всего 4 ---> должно быть +2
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

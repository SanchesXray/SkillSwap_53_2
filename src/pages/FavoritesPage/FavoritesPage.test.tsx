import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import FavoritesPage from './index'
import { getUsers, toggleLike } from '@/api/userApi'
import type { CatalogUser } from '@/components/CatalogSection'

vi.mock('@/api/userApi', () => ({
  getUsers: vi.fn(),
  toggleLike: vi.fn(),
}))

vi.mock('@/features/auth/model/authUtils', () => ({
  getAuthUser: () => ({ id: 'test-user' }),
}))

const createUser = (overrides: Partial<CatalogUser> = {}): CatalogUser => ({
  id: '1',
  name: 'Иван',
  avatarUrl: '/avatar.png',
  location: 'Санкт-Петербург',
  age: '34',
  gender: 'Мужской',
  likeCount: 10,
  aboutMe: 'О себе',
  email: 'ivan@mail.ru',
  isLiked: true,
  skillCanTeach: null,
  subcategoriesWantToLearn: [],
  favouriteSkills: [],
  canTeach: { id: 's1', title: 'Игра на барабанах' },
  wantsToLearn: [],
  ...overrides,
})

const renderPage = () =>
  render(
    <MemoryRouter>
      <FavoritesPage />
    </MemoryRouter>,
  )

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.mocked(getUsers).mockReset()
    vi.mocked(toggleLike).mockReset()
  })

  it('Показываем только избранных юзеров', async () => {
    vi.mocked(getUsers).mockResolvedValue([
      createUser({ id: '1', name: 'Иван', isLiked: true, likeCount: 5 }),
      createUser({ id: '2', name: 'Пётр', isLiked: false, likeCount: 20 }),
      createUser({ id: '3', name: 'Анна', isLiked: true, likeCount: 15 }),
    ])

    renderPage()

    expect(await screen.findByText('Анна')).toBeInTheDocument()
    expect(screen.getByText('Иван')).toBeInTheDocument()
    expect(screen.queryByText('Пётр')).not.toBeInTheDocument()

    const names = screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent)
    expect(names).toEqual(['Анна', 'Иван'])
  })

  it('Показываем пустое состояние, если избранных юзеров нету', async () => {
    vi.mocked(getUsers).mockResolvedValue([
      createUser({ id: '1', name: 'Иван', isLiked: false }),
    ])

    renderPage()

    expect(await screen.findByText('Избранных пользователей пока нет')).toBeInTheDocument()
  })

  it('Показываем пустое состояние, если во время запроса произошла ошибка', async () => {
    vi.mocked(getUsers).mockRejectedValue(new Error('Ошибка сети'))

    renderPage()

    expect(await screen.findByText('Избранных пользователей пока нет')).toBeInTheDocument()
  })

  it('Кликаем на лайк, чтобы анлайкнуть юзера, ну то есть снимаем с юзера лайк', async () => {
    vi.mocked(getUsers).mockResolvedValue([
      createUser({ id: '1', name: 'Иван', isLiked: true, likeCount: 5 }),
    ])
    vi.mocked(toggleLike).mockResolvedValue(undefined)

    renderPage()

    expect(await screen.findByText('Иван')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /убрать лайк/i }))

    await waitFor(() => expect(toggleLike).toHaveBeenCalledWith('1', false))
    await waitFor(() => expect(screen.queryByText('Иван')).not.toBeInTheDocument())
  })
})

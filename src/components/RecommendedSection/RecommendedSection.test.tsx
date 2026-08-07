import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, act } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RecommendedSection } from './RecommendedSection'

// Мокаем API
vi.mock('@/api/userApi', () => ({
  getUsers: vi.fn(),
}))

import { getUsers } from '@/api/userApi'

const mockedGetUsers = getUsers as unknown as ReturnType<typeof vi.fn>

// Мок IntersectionObserver для jsdom
class IOMock {
  callback: IntersectionObserverCallback
  constructor(cb: IntersectionObserverCallback) {
    this.callback = cb
  }
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = vi.fn(() => [])
  root = null
  rootMargin = ''
  thresholds = []
}

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', IOMock as unknown as typeof IntersectionObserver)
  mockedGetUsers.mockReset()
})

function makeUsers(count: number) {
  return Array.from({ length: count }).map((_, i) => ({
    id: String(i + 1),
    name: `User${i + 1}`,
    email: `u${i + 1}@test.ru`,
    avatarUrl: null,
    location: 'Москва, Россия',
    age: '25',
    gender: 'Не указан',
    skillCanTeach: { id: `s${i}`, name: 'Гитара', category: 'creativity', description: '', type: 'teach' as const, color: '', tags: [], imageUrl: null, authorId: '', createdAt: '' },
    subcategoriesWantToLearn: [{ id: `l${i}`, name: 'Йога', category: 'health', description: '', type: 'learn' as const, color: '', tags: [], imageUrl: null, authorId: '', createdAt: '' }],
    likeCount: 0,
    likedBy: [],
    dateRegistration: '',
    aboutMe: '',
    favouriteSkills: [],
    images: [],
    isLiked: false,
  }))
}

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>)

describe('RecommendedSection', () => {
  it('показывает состояние загрузки, потом список', async () => {
    mockedGetUsers.mockResolvedValue(makeUsers(5))

    renderWithRouter(<RecommendedSection />)

    // Ждём загрузку
    await waitFor(() => {
      expect(screen.getByText('User1')).toBeInTheDocument()
    })
    expect(screen.getByRole('heading', { name: 'Рекомендуем' })).toBeInTheDocument()
  })

  it('показывает не больше 21 карточки изначально', async () => {
    mockedGetUsers.mockResolvedValue(makeUsers(30))

    renderWithRouter(<RecommendedSection />)

    await waitFor(() => expect(screen.getByText('User1')).toBeInTheDocument())

    // User21 виден (21-я карточка)
    expect(screen.getByText('User21')).toBeInTheDocument()
    // User22 ещё не виден
    expect(screen.queryByText('User22')).not.toBeInTheDocument()
  })

  it('показывает ошибку, если API упал', async () => {
    mockedGetUsers.mockRejectedValue(new Error('fail'))

    renderWithRouter(<RecommendedSection />)

    await waitFor(() => {
      expect(screen.getByText('Не удалось загрузить рекомендации')).toBeInTheDocument()
    })
  })

  it('не показывает триггер, если карточек меньше PAGE_SIZE', async () => {
    mockedGetUsers.mockResolvedValue(makeUsers(5))

    const { container } = renderWithRouter(<RecommendedSection />)

    await waitFor(() => expect(screen.getByText('User1')).toBeInTheDocument())

    // Триггер (пустой div) не должен рендериться, т.к. hasMore = false
    const triggerCandidates = container.querySelectorAll('div[aria-hidden="true"]')
    expect(triggerCandidates.length).toBe(0)
  })

  it('подгружает следующие 21 карточек при срабатывании observer', async () => {
    mockedGetUsers.mockResolvedValue(makeUsers(50))
    vi.useFakeTimers()

    let capturedCallback: IntersectionObserverCallback | null = null

    class TrackedIO {
      constructor(cb: IntersectionObserverCallback) {
        capturedCallback = cb
      }
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
      root = null
      rootMargin = ''
      thresholds = []
    }
    vi.stubGlobal('IntersectionObserver', TrackedIO as unknown as typeof IntersectionObserver)

    renderWithRouter(<RecommendedSection />)

    // Ждём первичной загрузки
    await vi.waitFor(() => expect(capturedCallback).not.toBeNull())
    await vi.waitFor(() => expect(screen.getByText('User21')).toBeInTheDocument())

    // Триггерим observer вручную
    await act(async () => {
      capturedCallback?.(
        [{ isIntersecting: true } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      await vi.advanceTimersByTimeAsync(400)
    })

    // Теперь должна появиться 22-я карточка
    expect(screen.getByText('User22')).toBeInTheDocument()

    vi.useRealTimers()
  })
})

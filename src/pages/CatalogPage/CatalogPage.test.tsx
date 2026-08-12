import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import CatalogPage from './index'

vi.mock('@/api/userApi', () => ({
  getUsers: vi.fn().mockResolvedValue([]),
  getCurrentUserId: vi.fn(() => 'current-user'),
  toggleLike: vi.fn(),
}))

vi.mock('@/store/hooks', () => ({
  useAppDispatch: () => vi.fn(),
  useAppSelector: () => [],
}))

vi.mock('@/components/FilterBlock', () => ({
  FilterBlock: () => null,
}))

vi.mock('@/components/PopularSection/PopularSection', () => ({
  PopularSection: ({
    onCardClick,
  }: {
    onCardClick?: (skillId: string) => void
  }) => (
    <button type="button" onClick={() => onCardClick?.('14')}>
      Открыть навык
    </button>
  ),
}))

vi.mock('@/components/NewSection', () => ({
  NewSection: () => null,
}))

vi.mock('@/components/RecommendedSection/RecommendedSection', () => ({
  RecommendedSection: () => null,
}))

function SkillPageStub() {
  const { id } = useParams<{ id: string }>()

  return <div>Страница навыка {id}</div>
}

describe('CatalogPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('переходит на страницу выбранного навыка', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/skill/:id" element={<SkillPageStub />} />
        </Routes>
      </MemoryRouter>,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Открыть навык' }),
    )

    expect(
      screen.getByText('Страница навыка 14'),
    ).toBeInTheDocument()
  })
})
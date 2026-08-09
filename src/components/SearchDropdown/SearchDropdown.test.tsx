import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SearchDropdown } from './SearchDropdown'

const mockSuggestions = [
  { id: '1', label: 'Английский', category: 'Иностранные языки' },
  { id: '2', label: 'Французский', category: 'Иностранные языки' },
  { id: '3', label: 'Испанский', category: 'Иностранные языки' },
]

describe('SearchDropdown', () => {
  it('не рендерится при пустом запросе', () => {
    render(
      <SearchDropdown
        suggestions={mockSuggestions}
        query=""
        onSelect={() => {}}
        onClose={() => {}}
      />
    )

    expect(screen.queryByText('Английский')).not.toBeInTheDocument()
  })

  it('не рендерится при пустом списке подсказок', () => {
    render(
      <SearchDropdown
        suggestions={[]}
        query="test"
        onSelect={() => {}}
        onClose={() => {}}
      />
    )

    expect(screen.queryByText('Навыки по запросу')).not.toBeInTheDocument()
  })

  it('рендерит список подсказок', () => {
    render(
      <SearchDropdown
        suggestions={mockSuggestions}
        query="англ"
        onSelect={() => {}}
        onClose={() => {}}
      />
    )

    expect(screen.getByText('Навыки по запросу «англ»')).toBeInTheDocument()
    expect(screen.getByText('Английский')).toBeInTheDocument()
    expect(screen.getByText('Французский')).toBeInTheDocument()
    expect(screen.getByText('Испанский')).toBeInTheDocument()
  })

  it('вызывает onSelect при клике на подсказку', () => {
    const onSelect = vi.fn()
    const onClose = vi.fn()

    render(
      <SearchDropdown
        suggestions={mockSuggestions}
        query="англ"
        onSelect={onSelect}
        onClose={onClose}
      />
    )

    fireEvent.click(screen.getByText('Английский'))
    expect(onSelect).toHaveBeenCalledWith('Английский')
    expect(onClose).toHaveBeenCalled()
  })

  it('показывает категорию для каждого навыка', () => {
    render(
      <SearchDropdown
        suggestions={mockSuggestions}
        query="англ"
        onSelect={() => {}}
        onClose={() => {}}
      />
    )

    // Используем getAllByText, так как категория повторяется
    const categories = screen.getAllByText('Иностранные языки')
    expect(categories).toHaveLength(3)
    
    // Проверяем, что каждый навык отображается с категорией
    expect(screen.getByText('Английский')).toBeInTheDocument()
    expect(screen.getByText('Французский')).toBeInTheDocument()
    expect(screen.getByText('Испанский')).toBeInTheDocument()
  })
})
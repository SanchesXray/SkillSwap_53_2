import { FC } from 'react'
import { SearchSuggestion } from '@/shared/hooks/useSearch'

interface SearchDropdownProps {
  suggestions: SearchSuggestion[]
  query: string
  onSelect: (skill: string) => void
  onClose: () => void
}

export const SearchDropdown: FC<SearchDropdownProps> = ({
  suggestions,
  query,
  onSelect,
  onClose,
}) => {
  if (!query.trim() || suggestions.length === 0) return null

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-gray-200 shadow-lg max-h-[300px] overflow-y-auto z-50">
      <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-100">
        Навыки по запросу «{query}»
      </div>
      
      {suggestions.map((suggestion) => (
        <div
          key={suggestion.id}
          className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0"
          onClick={() => {
            onSelect(suggestion.label)
            onClose()
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">
              {suggestion.label}
            </span>
            <span className="text-xs text-gray-400">
              {suggestion.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
import { useState, useEffect, useMemo } from 'react'
import { getCategories } from '@/api/userApi'

export interface SearchSuggestion {
  id: string
  label: string
  category: string
}

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [allSkills, setAllSkills] = useState<SearchSuggestion[]>([])

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const categories = await getCategories()

        // Собираем все навыки из всех категорий
        const skills: SearchSuggestion[] = []
        categories.forEach(cat => {
          cat.subcategories.forEach(sub => {
            skills.push({
              id: sub.id,
              label: sub.name,
              category: cat.title,
            })
          })
        })

        setAllSkills(skills)
      } catch (error) {
        console.error('Ошибка загрузки навыков:', error)
      }
    }
    loadSkills()
  }, [])

  const suggestions = useMemo(() => {
  if (!searchQuery.trim()) return []
  
  const query = searchQuery.toLowerCase().trim()

  return allSkills
    .filter(skill => skill.label.toLowerCase().includes(query))
    .slice(0, 10)
}, [searchQuery, allSkills])

  return {
    searchQuery,
    setSearchQuery,
    suggestions,
  }
}
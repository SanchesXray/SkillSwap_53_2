import type { Category } from '@/shared/types'

const BASE_URL = import.meta.env.VITE_BASE_URL

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/categories.json`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  return response.json()
}

export async function fetchCategoriesById(id: number): Promise<Category | undefined> {
  const categories = await fetchCategories()
  return categories.find((category) => category.id === id)
}

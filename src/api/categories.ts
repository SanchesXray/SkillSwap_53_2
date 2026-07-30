import type { Category, Subcategory } from '@/shared/types'

const BASE_URL = '/db'

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/categories.json`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  return response.json()
}

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const response = await fetch(`${BASE_URL}/subcategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subcategories')
  return response.json()
}

/** Подкатегории конкретной категории */
export async function fetchSubcategoriesByCategory(categoryId: string): Promise<Subcategory[]> {
  const subcategories = await fetchSubcategories()
  return subcategories.filter((subcategory) => subcategory.categoryId === categoryId)
}

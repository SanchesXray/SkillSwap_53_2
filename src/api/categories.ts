import type { Category, Subcategory } from '@/shared/types'

const BASE_URL = '/db'

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/categories.json`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  const categories: Category[] = await response.json()

  return categories.map((category) => ({
    ...category
  }))
}

export async function fetchCategoriesById(id: string): Promise<Category | undefined> {
  const categories = await fetchCategories()
  return categories.find((category) => category.id === id)
}

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const response = await fetch(`${BASE_URL}/subCategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subcategories')

  const subcategories: Subcategory[] = await response.json()
  return subcategories
}

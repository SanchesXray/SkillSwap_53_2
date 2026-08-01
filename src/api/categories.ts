import type { Category, Subcategory } from '@/shared/types'

const BASE_URL = '/db'

type CategoryResponse = Omit<Category, 'id' | 'subcategories'> & {
  id: number | string
  subcategories?: Category['subcategories']
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/categories.json`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  const categories: CategoryResponse[] = await response.json()

  return categories.map((category) => ({
    ...category,
    id: String(category.id),
    subcategories: category.subcategories ?? [],
  }))
}

export async function fetchCategoriesById(id: string): Promise<Category | undefined> {
  const categories = await fetchCategories()
  return categories.find((category) => category.id === id)
}

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const response = await fetch(`${BASE_URL}/subcategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subcategories')

  const subcategories: Array<Omit<Subcategory, 'id' | 'categoryId'> & {
    id: number | string
    categoryId: number | string
  }> = await response.json()

  return subcategories.map((subcategory) => ({
    ...subcategory,
    id: String(subcategory.id),
    categoryId: String(subcategory.categoryId),
  }))
}

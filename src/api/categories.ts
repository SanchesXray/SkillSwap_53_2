import type { Category, Subcategory } from '@/shared/types'

const BASE_URL = '/db'

type CategoryResponse = {
  id: number | string
  label?: string
  name?: string
  icon?: string
  color?: string
}

type SubcategoryResponse = {
  id: number | string
  label?: string
  name?: string
  categoryId: number | string
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/categories.json`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  const categories: CategoryResponse[] = await response.json()

  return categories.map((category) => ({
    ...category,
    id: String(category.id),
    name: category.name ?? category.label ?? '',
    label: category.label ?? category.name ?? '',
  }))
}

export async function fetchCategoriesById(id: number): Promise<Category | undefined> {
  const categories = await fetchCategories()
  return categories.find((category) => category.id === String(id))
}

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const response = await fetch(`${BASE_URL}/subCategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subcategories')
  const subcategories: SubcategoryResponse[] = await response.json()
  console.log(subcategories)

  return subcategories.map((subcategory) => ({
    id: String(subcategory.id),
    name: subcategory.name ?? subcategory.label ?? '',
    categoryId: String(subcategory.categoryId),
  }))
}

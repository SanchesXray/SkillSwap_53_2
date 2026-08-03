import type { Category, Subcategory } from '@/shared/types'

const API_URL = 'http://localhost:3001/api'

const CATEGORY_ICONS: Record<string, string> = {
  businessIcon: '/assets/icons/categories/business.svg',
  languagesIcon: '/assets/icons/categories/global.svg',
  homeIcon: '/assets/icons/categories/home.svg',
  creativityIcon: '/assets/icons/categories/palette.svg',
  educationIcon: '/assets/icons/categories/book.svg',
  healthIcon: '/assets/icons/categories/lifestyle.svg',
}

type CategoryResponse = Omit<Category, 'id' | 'subcategories'> & {
  id: number | string
  subcategories?: Array<Omit<Subcategory, 'id' | 'categoryId'> & { id: number | string }>
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/categories`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  const categories: CategoryResponse[] = await response.json()

  return categories.map((category) => ({
    ...category,
    id: String(category.id),
    icon: CATEGORY_ICONS[category.icon] ?? category.icon,
    subcategories: (category.subcategories ?? []).map((subcategory) => ({
      ...subcategory,
      id: String(subcategory.id),
      categoryId: String(category.id),
    })),
  }))
}

export async function fetchCategoriesById(id: string): Promise<Category | undefined> {
  const categories = await fetchCategories()
  return categories.find((category) => category.id === id)
}

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const categories = await fetchCategories()
  return categories.flatMap((category) => category.subcategories)
}

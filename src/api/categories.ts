import type { Category, Subcategory } from '@/shared/types'
import { getDb, delay } from '@/api/mock/mockDb'

const BASE = import.meta.env.BASE_URL;

const CATEGORY_ICONS: Record<string, string> = {
  businessIcon: `${BASE}assets/icons/categories/business.svg`,
  languagesIcon: `${BASE}assets/icons/categories/global.svg`,
  homeIcon: `${BASE}assets/icons/categories/home.svg`,
  creativityIcon: `${BASE}assets/icons/categories/palette.svg`,
  educationIcon: `${BASE}assets/icons/categories/book.svg`,
  healthIcon: `${BASE}assets/icons/categories/lifestyle.svg`,
}

export async function fetchCategories(): Promise<Category[]> {
  await delay()

  const db = await getDb()
  const categories = db.categories || []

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

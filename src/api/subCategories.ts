import type { Subcategory } from '@/shared/types'
import { fetchCategories } from '@/api/categories'

export async function fetchSubCategories(): Promise<Subcategory[]> {
  const categories = await fetchCategories()
  return categories.flatMap((category) => category.subcategories)
}

export async function fetchSubCategoriesById(id: number): Promise<Subcategory | undefined> {
  const subCategories = await fetchSubCategories()
  return subCategories.find((subcategory) => subcategory.id === String(id))
}

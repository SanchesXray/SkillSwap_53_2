import type { SubCategory} from '@/shared/types'

const BASE_URL = import.meta.env.VITE_BASE_URL

export async function fetchSubCategories(): Promise<SubCategory[]> {
  const response = await fetch(`${BASE_URL}/subCategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subCategories')
  return response.json()
}

export async function fetchSubCategoriesById(id: number): Promise<SubCategory | undefined> {
  const subCategories = await fetchSubCategories()
  return subCategories.find((subcategory) => subcategory.id === id)
}

import type { SubCategory } from '@/shared/types'

const BASE_URL = '/db'

type SubCategoryResponse = {
  id: number | string
  label?: string
  name?: string
  categoryId: number | string
}

export async function fetchSubCategories(): Promise<SubCategory[]> {
  const response = await fetch(`${BASE_URL}/subCategories.json`)
  if (!response.ok) throw new Error('Failed to fetch subCategories')
  const subCategories: SubCategoryResponse[] = await response.json()

  return subCategories.map((subcategory) => ({
    id: String(subcategory.id),
    name: subcategory.name ?? subcategory.label ?? '',
    label: subcategory.label ?? subcategory.name ?? '',
    categoryId: String(subcategory.categoryId),
  }))
}

export async function fetchSubCategoriesById(id: number): Promise<SubCategory | undefined> {
  const subCategories = await fetchSubCategories()
  return subCategories.find((subcategory) => subcategory.id === String(id))
}

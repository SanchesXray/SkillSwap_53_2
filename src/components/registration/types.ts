import type { Gender } from '@/shared/lib/constants'

export interface IRegisterForm {
  email: string
  password: string
  avatar: File | null
  name: string
  birthDate: Date | null
  gender: Gender | null
  city: string | null
  categoryId: string | null
  subcategoryId: string | null
  skillName: string
  description: string
  skillCategoryId: string | null
  skillCategoryName: string
  skillSubcategoryId: string | null
  skillSubcategoryName: string
  images: File[]
}

export const initialRegisterForm: IRegisterForm = {
  email: '',
  password: '',
  avatar: null,
  name: '',
  birthDate: null,
  gender: null,
  city: null,
categoryId: null,
  subcategoryId: null,
  skillName: '',
  description: '',
  skillCategoryId: null,
  skillCategoryName: '',
  skillSubcategoryId: null,
  skillSubcategoryName: '',
  images: [],
}

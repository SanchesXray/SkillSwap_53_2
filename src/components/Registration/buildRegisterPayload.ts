import type { RegisterPayload } from '@/shared/types'
import { calculateAge } from '@/utils/dateUtils'
import { fileToCompressedDataUrl, filesToCompressedDataUrls } from '@/shared/lib/imageUtils'
import type { IRegisterForm } from './types'

export async function buildRegisterPayload(form: IRegisterForm): Promise<RegisterPayload> {
  const [avatarUrl, images] = await Promise.all([
    form.avatar ? fileToCompressedDataUrl(form.avatar) : Promise.resolve(null),
    filesToCompressedDataUrls(form.images),
  ])

  return {
    name: form.name,
    email: form.email.trim().toLowerCase(),
    password: form.password,
    location: form.city ?? 'Не указан',
    age: form.birthDate ? calculateAge(form.birthDate.toISOString()) : 'Не указан',
    birthDate: form.birthDate ? form.birthDate.toLocaleDateString('en-CA') : null,
    gender: form.gender ?? 'Не указан',
    aboutMe: form.description,
    avatarUrl,
    images,
    wantToLearn: {
      categoryId: form.categoryId,
      subcategoryId: form.subcategoryId,
    },
    skillCanTeach: {
      name: form.skillName,
      description: form.description,
      categoryId: form.skillCategoryId,
      subcategoryId: form.skillSubcategoryId,
    },
  }
}

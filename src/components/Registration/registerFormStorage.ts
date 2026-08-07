import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { IRegisterForm } from './types'

export type StoredRegisterForm = Omit<IRegisterForm, 'avatar' | 'images'>

export function saveRegisterFormDraft(form: IRegisterForm): void {
  const { avatar, images, ...storableForm } = form
  void avatar
  void images

  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.REGISTER_FORM, JSON.stringify(storableForm))
  } catch {
    console.error('Failed to save register form draft to localStorage')
  }
}

export function getRegisterFormDraft(): StoredRegisterForm | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTER_FORM)
    if (!raw) return null

    const parsed = JSON.parse(raw) as StoredRegisterForm & { birthDate: string | null }
    return {
      ...parsed,
      birthDate: parsed.birthDate ? new Date(parsed.birthDate) : null,
    }
  } catch {
    return null
  }
}

export function clearRegisterFormDraft(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.REGISTER_FORM)
}

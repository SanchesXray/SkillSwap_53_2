// Расширенный тип пользователя для карточки каталога.
// Когда бэкенд/моки будут готовы — заменим на импорт из '@/shared/types'.
import type { UserCardUser } from '@/shared/types'

export interface CatalogUser  extends UserCardUser {
  id: string
  name: string
  avatarUrl: string
  location: string
  age: string
  /** Навык, которому пользователь может научить (главный) */
  canTeach: {
    id: string
    title: string
    /** Ключ цвета из палитры темы: business | creativity | languages | education | home | health | plus */
    colorKey?: TagColorKey
  }
  /** Навыки, которым пользователь хочет научиться */
  wantsToLearn: Array<{
    id: string
    title: string
    colorKey?: TagColorKey
  }>
}

export type TagColorKey =
  | 'business'
  | 'creativity'
  | 'languages'
  | 'education'
  | 'home'
  | 'health'
  | 'plus'

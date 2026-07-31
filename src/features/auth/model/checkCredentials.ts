import { fetchUsers } from '@/api/users'
import type { User } from '@/shared/types'

/**
 * Запись пользователя в моках `public/db/users.json`.
 *
 * Общий тип `User` (см. `@/shared/types`) намеренно не содержит поле `password` —
 * он используется по всему приложению для публичных данных профиля (карточки
 * навыков, авторы и т.д.), и хранить там пароль было бы небезопасной практикой.
 * Здесь же, только для проверки моковой авторизации на этапе регистрации,
 * мы ожидаем, что объекты в users.json дополнительно содержат `password`.
 */
export interface MockUserRecord extends User {
  password: string
}

export type CredentialsCheckResult =
  | { status: 'authorized'; user: MockUserRecord }
  | { status: 'wrongPassword' }
  | { status: 'notFound' }

/**
 * Проверяет email/пароль по моковым данным пользователей.
 * - authorized — пользователь с таким email найден, пароль совпал
 * - wrongPassword — пользователь найден, но пароль не совпал
 * - notFound — пользователя с таким email нет — нужно продолжить регистрацию
 */
export async function checkCredentials(
  email: string,
  password: string,
): Promise<CredentialsCheckResult> {
  const users = (await fetchUsers()) as MockUserRecord[]
  const normalizedEmail = email.trim().toLowerCase()

  const found = users.find((user) => user.email.trim().toLowerCase() === normalizedEmail)

  if (!found) {
    return { status: 'notFound' }
  }

  if (found.password !== password) {
    return { status: 'wrongPassword' }
  }

  return { status: 'authorized', user: found }
}

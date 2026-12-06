import type { User } from '@/shared/types'
import { fetchUserById } from '@/api/users'

export async function getUserById(id: string): Promise<User | null> {
  try {
    const user = await fetchUserById(id)
    return user ?? null
  } catch (error) {
    console.error(`Ошибка загрузки пользователя ${id}:`, error)
    return null
  }
}

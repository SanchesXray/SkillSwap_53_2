import type { User } from '@/shared/types'
import { getDb, delay } from '@/api/mock/mockDb'

export async function fetchUsers(): Promise<User[]> {
  await delay()

  const db = await getDb()
  return db.users
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}

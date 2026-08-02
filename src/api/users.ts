import type { User } from '@/shared/types'

const API_URL = 'http://localhost:3001/api'

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${API_URL}/users/raw`)
  if (!response.ok) throw new Error('Failed to fetch users')
  return response.json()
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}

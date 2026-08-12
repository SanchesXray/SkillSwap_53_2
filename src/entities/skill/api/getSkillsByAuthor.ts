import type { Skill } from '@/shared/types'
import { fetchUsers } from '@/api/users'

export async function getSkillsByAuthor(authorId: string): Promise<Skill[]> {
  const users = await fetchUsers()
  const user = users.find((u) => u.id === authorId)
  if (!user) return []

  const result: Skill[] = []

  if (user.skillCanTeach) {
    result.push({ ...user.skillCanTeach, type: 'teach', authorId: user.id })
  }

  const wantToLearn: Skill[] = user.subcategoriesWantToLearn || []
  for (const s of wantToLearn) {
    result.push({ ...s, type: 'learn', authorId: user.id })
  }

  const favSkills: Skill[] = user.favouriteSkills || []
  for (const s of favSkills) {
    result.push({ ...s, type: 'learn', authorId: user.id })
  }

  return result
}

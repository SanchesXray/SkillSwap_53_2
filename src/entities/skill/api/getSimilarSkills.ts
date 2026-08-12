import type { Skill } from '@/shared/types'
import { fetchUsers } from '@/api/users'

export async function getSimilarSkills(category: string, currentSkillId: string): Promise<Skill[]> {
  const users = await fetchUsers()
  const skills: Skill[] = []

  users.forEach((user) => {
    if (user.skillCanTeach && user.skillCanTeach.category === category) {
      skills.push({ ...user.skillCanTeach, type: 'teach', authorId: user.id })
    }

    (user.subcategoriesWantToLearn || []).forEach((s) => {
      if (s.category === category) skills.push({ ...s, type: 'learn', authorId: user.id })
    })
  })

  return skills.filter((s) => s.id !== currentSkillId)
}

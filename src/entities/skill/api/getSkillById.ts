import { fetchUsers } from '@/api/users'
import type { Skill } from '../model/types'

export const getSkill = async (id: string, authorId?: string): Promise<Skill> => {
  const users = await fetchUsers()

  // If an authorId is provided, try to resolve the skill specifically from that author first
  if (authorId) {
    const user = users.find((u) => u.id === authorId)
    if (user) {
      if (user.skillCanTeach && user.skillCanTeach.id === id) {
        return { ...user.skillCanTeach, type: 'teach', authorId: user.id }
      }

      const learn = (user.subcategoriesWantToLearn || []).find((s) => s.id === id)
      if (learn) return { ...learn, type: 'learn', authorId: user.id }

      const fav = (user.favouriteSkills || []).find((s) => s.id === id)
      if (fav) return { ...fav, type: 'learn', authorId: user.id }
      throw new Error('Навык не найден')
    }
  }

  // Fallback: scan all users and return the first match
  for (const user of users) {
    if (user.skillCanTeach && user.skillCanTeach.id === id) {
      return {
        ...user.skillCanTeach,
        type: 'teach',
        authorId: user.id,
      }
    }

    const learn = (user.subcategoriesWantToLearn || []).find((s) => s.id === id)
    if (learn) {
      return {
        ...learn,
        type: 'learn',
        authorId: user.id,
      }
    }

    const fav = (user.favouriteSkills || []).find((s) => s.id === id)
    if (fav) {
      return {
        ...fav,
        type: 'learn',
        authorId: user.id,
      }
    }
  }

  throw new Error('Навык не найден')
}

import type { Skill } from '@/shared/types'
import { getDb, delay } from '@/api/mock/mockDb'

export async function fetchSkills(): Promise<Skill[]> {
  await delay()

  const db = await getDb()

  // Отдельной коллекции навыков в db.json нет —
  // собираем их из профилей пользователей (как делал серверный getSkill).
  const skills = new Map<string, Skill>()

  for (const user of db.users) {
    if (user.skillCanTeach) skills.set(user.skillCanTeach.id, user.skillCanTeach)
    for (const skill of user.subcategoriesWantToLearn ?? []) {
      skills.set(skill.id, skill)
    }
    for (const skill of user.favouriteSkills ?? []) {
      skills.set(skill.id, skill)
    }
  }

  return Array.from(skills.values())
}

export async function fetchSkillById(id: string): Promise<Skill | undefined> {
  const skills = await fetchSkills()
  return skills.find((skill) => skill.id === id)
}

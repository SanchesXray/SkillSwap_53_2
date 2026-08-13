import { CatalogUser } from '@/components/CatalogSection' //FIXME: в типе CatalogUser надо поправить поля canTeach и wantsToLearn, сейчас там несоответствие этих полей с User, но тут все работает, потому что в рантайме поля есть.
import { normalizeSearchValue } from '@/shared/lib/utils'
import { Filters } from '@/shared/types'
import { getCityFromLocation } from '@/shared/lib/helpers'

const GENDER_FOR_FILTER: Record<string, string> = {
  //у User gender: 'Мужской' | 'Женский'; а GenderOption = 'any' | 'male' | 'female', соспоставляем их (не меняем GenderOption, чтобы ничего случайно не сломать)
  male: 'Мужской',
  female: 'Женский',
}

/**
 * проверяет, что название навыка содержит поисковый запрос (или запрос - название категории навыка)
 * @param skill - навык пользователя (может отсутствовать)
 * @param query - уже нормализованный поисковый запрос
 * @returns true, если навык подходит под запрос
 */
function isSkillMatchQuery(
  skill: { name?: string; category?: string } | null | undefined,
  query: string,
) {
  if (!skill) {
    return false
  }
  const name = skill.name ? normalizeSearchValue(skill.name) : ''
  const category = skill.category ? normalizeSearchValue(skill.category) : ''
  return name.includes(query) || category.includes(query)
}

/**
 * функция фильтрации пользователей.
 * @param users - массив всех пользователей
 * @param filters - объект с фильтрами (будет передан из локального состояния filters)
 * @returns отфильтрованный массив пользователей
 */
export function filterUsers(users: CatalogUser[], filters: Filters) {
  const query = normalizeSearchValue(filters.query ?? '') //поисковый запрос по названию навыка

  return users.filter((user) => {
    if (query) {
      const teachMatch = isSkillMatchQuery(user.skillCanTeach, query)
      const learnMatch = (user.subcategoriesWantToLearn ?? []).some((skillItem) =>
        isSkillMatchQuery(skillItem, query),
      )

      let isQueryCoincide = teachMatch || learnMatch
      if (filters.role === 'learn') {
        isQueryCoincide = teachMatch
      } else if (filters.role === 'teach') {
        isQueryCoincide = learnMatch
      }

      if (!isQueryCoincide) {
        return false
      }
    }

    if (filters.gender !== 'any') {
      const currentGender = GENDER_FOR_FILTER[filters.gender]
      if (user.gender !== currentGender) {
        return false
      }
    }
    if (filters.cities.length > 0) {
      if (!user.location || !filters.cities.includes(user.location)) {
        // сейчас фильтрация по городам не работает, потому что у юзеров указаны город, страна, а в списке городов - только города.
        return false //если надо протестить - поменяй временно !filters.cities.includes(user.location)) на !filters.cities.includes(user.location.split(',')[0]))
      }
    }

    const selectedCategories = filters.categories // выбранные категории
    if (filters.role === 'teach') {
      //если выбрано "хочу научиться"
      if (!user.subcategoriesWantToLearn || user.subcategoriesWantToLearn.length === 0) {
        //если у пользователя нет такого навыка, не добавляем его в итоговый массив
        return false
      }
      if (selectedCategories.length > 0) {
        //если выбранные категории не пусты
        const isCoincide = user.subcategoriesWantToLearn.some(
          (
            skillItem, // ищем совпадения (есть ли в массиве subcategoriesWantToLearn хотя бы один элемент, который совпадает по имени с каким-либо элементом из selectedCategories)
          ) => selectedCategories.includes(skillItem.name),
        )
        if (!isCoincide) {
          //если совпадений нет - не добавляем пользователя в итоговый массив
          return false
        }
      }
    } else if (filters.role === 'learn') {
      if (!user.skillCanTeach) {
        return false
      }
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(user.skillCanTeach.name)) {
          //проверяем сразу наличие в массиве selectedCategories, т.к. навык "Могу научить" может быть только один.
          return false
        }
      }
    } else {
      if (selectedCategories.length > 0) {
        const teachCoincide =
          user.skillCanTeach && selectedCategories.includes(user.skillCanTeach.name) //если навык у пользователя есть и он совпадает с элементом из selectedCategories
        const learnCoincide =
          user.subcategoriesWantToLearn &&
          user.subcategoriesWantToLearn.some(
            (skillItem) => selectedCategories.includes(skillItem.name), //если желаемый навык у пользователя есть и он (или они) совпадают по имени с каким-либо из элементов selectedCategories
          )
        if (!teachCoincide && !learnCoincide) {
          //в случае несовпадения - не добавляем пользователя в итоговый массив
          return false
        }
      }
    }
    return true
  })
}

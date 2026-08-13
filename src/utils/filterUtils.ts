import { CatalogUser } from '@/components/CatalogSection' //FIXME: в типе CatalogUser надо поправить поля canTeach и wantsToLearn, сейчас там несоответствие этих полей с User, но тут все работает, потому что в рантайме поля есть.
import { getCityFromLocation } from '@/shared/lib/helpers'
import { normalizeSearchValue } from '@/shared/lib/utils'
import { Filters } from '@/shared/types'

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
  const selectedCities = new Set(filters.cities.map(normalizeSearchValue)) //выбранные города, приведённые к единому виду - так сравнение не зависит от регистра и буквы ё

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
    if (selectedCities.size > 0) {
      //у пользователя location хранится как «Город, Страна» («Томск, Россия»), а в фильтре - только название города, поэтому сравниваем именно город
      const userCity = normalizeSearchValue(getCityFromLocation(user.location))
      if (!userCity || !selectedCities.has(userCity)) {
        return false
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

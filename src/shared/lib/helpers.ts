

/** Форматирует дату в читаемый вид */
export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateString))
}

/** Обрезает строку до maxLength символов */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '...'
}

/** Генерирует уникальный id */
export function generateId(): string {
  return crypto.randomUUID()
}

/**
 * Достаёт название города из строки местоположения пользователя.
 * У пользователей location хранится как «Город, Страна» («Томск, Россия»),
 * а в справочнике /api/cities — только названия городов («Томск»),
 * поэтому сравнивать location напрямую со списком городов нельзя.
 * @param location - строка местоположения пользователя
 * @returns название города или пустую строку, если местоположение не указано
 */
export function getCityFromLocation(location?: string | null): string {
  return location?.split(',')[0].trim() ?? ''
}

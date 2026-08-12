export const ROUTES = {
  HOME: '/',
  SKILL: '/skill/:id',
  PROFILE: '/profile',
  FAVORITES: '/favorites',
  CREATE: '/create',
  LOGIN: '/login',
  REGISTER: '/register',
  ERROR: '/error'
} as const

export const SKILL_AUTHOR_PARAM = 'authorId'

export const buildSkillPath = (skillId: string, authorId?: string): string => {
  const path = `/skill/${encodeURIComponent(skillId)}`

  return authorId
    ? `${path}?${SKILL_AUTHOR_PARAM}=${encodeURIComponent(authorId)}`
    : path
}

/** Простая проверка формата email для валидации форм */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const SKILL_CATEGORIES = [
  'Программирование',
  'Дизайн',
  'Языки',
  'Музыка',
  'Спорт',
  'Кулинария',
  'Фото и видео',
  'Бизнес',
  'Другое',
] as const

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'skillswap_auth_user',
  FAVORITES: 'skillswap_favorites',
  REQUESTS: 'skillswap_requests',
  THEME: 'skillswap_theme',
  REGISTER_FORM: 'skillswap_register_form',
} as const

export const GENDER_OPTIONS = [
  { value: 'unspecified', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
] as const

export type Gender = (typeof GENDER_OPTIONS)[number]['value']

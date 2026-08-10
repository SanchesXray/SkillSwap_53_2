import businessIcon from '@/shared/assets/icons/nav-icons/business-icon.svg'
import languagesIcon from '@/shared/assets/icons/nav-icons/languages-icon.svg'
import homeIcon from '@/shared/assets/icons/nav-icons/home-icon.svg'
import creativityIcon from '@/shared/assets/icons/nav-icons/creativity-icon.svg'
import educationIcon from '@/shared/assets/icons/nav-icons/education-icon.svg'
import healthIcon from '@/shared/assets/icons/nav-icons/health-icon.svg'

export type HeaderNavSubcategory = {
  title: string
  href: string
}

export type HeaderNavCategory = {
  title: string
  icon: string
  href: string
  subcategories?: HeaderNavSubcategory[]
}

export const headerNavCategories: HeaderNavCategory[] = [
  {
    title: 'Бизнес и карьера',
    icon: businessIcon,
    href: '/',
    subcategories: [
      { title: 'Управление командой', href: '/' },
      { title: 'Маркетинг и реклама', href: '/' },
      { title: 'Продажи и переговоры', href: '/' },
      { title: 'Личный бренд', href: '/' },
      { title: 'Резюме и собеседование', href: '/' },
      { title: 'Тайм-менеджмент', href: '/' },
      { title: 'Проектное управление', href: '/' },
      { title: 'Предпринимательство', href: '/' },
    ],
  },
  {
    title: 'Иностранные языки',
    icon: languagesIcon,
    href: '/docs/primitives/hover-card',
    subcategories: [
      { title: 'Английский', href: '/' },
      { title: 'Французский', href: '/' },
      { title: 'Испанский', href: '/' },
      { title: 'Немецкий', href: '/' },
      { title: 'Китайский', href: '/' },
      { title: 'Японский', href: '/' },
      { title: 'Подготовка к экзаменам (IELTS, TOEFL)', href: '/' },
    ],
  },
  {
    title: 'Дом и уют',
    icon: homeIcon,
    href: '/',
    subcategories: [
      { title: 'Уборка и организация', href: '/' },
      { title: 'Домашние финансы', href: '/' },
      { title: 'Приготовление еды', href: '/' },
      { title: 'Домашние растения', href: '/' },
      { title: 'Ремонт', href: '/' },
      { title: 'Хранение вещей', href: '/' },
    ],
  },
  {
    title: 'Творчество и искусство',
    icon: creativityIcon,
    href: '/',
    subcategories: [
      { title: 'Рисование и иллюстрация', href: '/' },
      { title: 'Фотография', href: '/' },
      { title: 'Видеомонтаж', href: '/' },
      { title: 'Музыка и звук', href: '/' },
      { title: 'Актёрское мастерство', href: '/' },
      { title: 'Креативное письмо', href: '/' },
      { title: 'Арт-терапия', href: '/' },
      { title: 'Декор и DIY', href: '/' },
    ],
  },
  {
    title: 'Образование и развитие',
    icon: educationIcon,
    href: '/',
    subcategories: [
      { title: 'Личностное развитие', href: '/' },
      { title: 'Навыки обучения', href: '/' },
      { title: 'Когнитивные техники', href: '/' },
      { title: 'Скорочтение', href: '/' },
      { title: 'Навыки преподавания', href: '/' },
      { title: 'Коучинг', href: '/' },
    ],
  },
  {
    title: 'Здоровье и лайфстайл',
    icon: healthIcon,
    href: '/',
    subcategories: [
      { title: 'Йога и медитация', href: '/' },
      { title: 'Питание и ЗОЖ', href: '/' },
      { title: 'Ментальное здоровье', href: '/' },
      { title: 'Осознанность', href: '/' },
      { title: 'Физические тренировки', href: '/' },
      { title: 'Сон и восстановление', href: '/' },
      { title: 'Баланс жизни и работы', href: '/' },
    ],
  },
]

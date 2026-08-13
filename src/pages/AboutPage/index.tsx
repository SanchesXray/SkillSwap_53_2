import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import { getAuthUser } from '@/features/auth/model/authUtils'
import { Button } from '@/shared/ui/button'

const PROJECT_INTRO = {
  headline: 'SkillSwap — платформа взаимного обучения',
  lead: 'Мы объединяем людей, которые хотят учиться и учить. Без денег, без посредников — только честный обмен знаниями.',
}

const PROJECT_DESCRIPTION =
  'SkillSwap — это цифровое сообщество, где каждый участник может предложить свою экспертизу в обмен на чужую. ' +
  'Проект родился из идеи, что лучший способ закрепить материал — объяснить его другому. ' +
  'Мы создаём экосистему, в которой обучение становится социальным, доступным и взаимовыгодным процессом.'

const PROJECT_STATS = [
  { id: 'users', value: '500+', label: 'активных пользователей' },
  { id: 'swaps', value: '1 200+', label: 'успешных обменов' },
  { id: 'skills', value: '50+', label: 'навыков в каталоге' },
]

const CORE_FEATURES = [
  {
    id: 'profile',
    icon: '👤',
    title: 'Персональный профиль',
    text: 'Создайте страницу с вашими навыками, опытом и интересами. Система тегов помогает быстро найти подходящих партнёров.',
  },
  {
    id: 'search',
    icon: '🔍',
    title: 'Умный поиск',
    text: 'Фильтры по навыкам, городу, формату и уровню. Алгоритм рекомендаций предлагает наиболее релевантные пары.',
  },
  {
    id: 'chat',
    icon: '💬',
    title: 'Встроенный чат',
    text: 'Обсуждайте детали встреч, договаривайтесь о формате и времени прямо в приложении.',
  },
  {
    id: 'rating',
    icon: '⭐',
    title: 'Рейтинг и отзывы',
    text: 'После каждого обмена участники оставляют отзывы. Прозрачная репутация помогает выбирать надёжных партнёров.',
  },
  {
    id: 'schedule',
    icon: '📆',
    title: 'Планирование встреч',
    text: 'Создавайте встречи, отправляйте напоминания и синхронизируйте расписание.',
  },
  {
    id: 'safety',
    icon: '🛡️',
    title: 'Модерация',
    text: 'Команда модераторов следит за соблюдением правил сообщества. Жалобы рассматриваются в течение 24 часов.',
  },
]

const USER_REVIEWS = [
  {
    id: 1,
    initials: 'АК',
    name: 'Анна Козлова',
    role: 'UX-дизайнер',
    text: 'Через SkillSwap я научилась основам Python, а взамен поделилась опытом в Figma. Обмен занял три встречи, и теперь я автоматизирую рутинные задачи. Крутая идея!',
  },
  {
    id: 2,
    initials: 'ДМ',
    name: 'Дмитрий Морозов',
    role: 'Backend-разработчик',
    text: 'Нашёл партнёра для изучения английского технического языка. Общаемся уже два месяца, мой уровень вырос с B1 до B2. Рекомендую всем!',
  },
  {
    id: 3,
    initials: 'ЕС',
    name: 'Елена Смирнова',
    role: 'Маркетолог',
    text: 'Преподавала SMM начинающему предпринимателю, а он научил меня основам бухгалтерии. Win-win! Платформа очень удобная.',
  },
  {
    id: 4,
    initials: 'ИП',
    name: 'Иван Петров',
    role: 'Студент ВШЭ',
    text: 'Использую SkillSwap для подготовки к собеседованиям. Нашёл ребят из крупных IT-компаний, которые проводили мок-интервью. Получил оффер мечты!',
  },
]

const CONTACTS = [
  {
    label: 'Email',
    value: 'hello@skillswap.ru',
    href: 'mailto:hello@skillswap.ru',
  },
  {
    label: 'Telegram',
    value: '@skillswap_support',
    href: 'https://t.me/skillswap_support',
  },
  {
    label: 'GitHub',
    value: 'PM-YandexPracticum',
    href: 'https://github.com/PM-YandexPracticum/SkillSwap_53_2',
  },
]

const WRAPPER_CLASSES = 'mx-auto w-full max-w-[1120px] px-space-md sm:px-space-lg'
const SECTION_CLASSES = 'py-space-2xl md:py-16'
const HEADING_CLASSES = 'mb-space-xl text-center text-h2 md:text-[28px] md:leading-9'
const CARD_CLASSES = 'rounded-radius-lg border border-muted bg-card p-space-lg'
const ACCENT_TEXT_CLASSES = 'text-[var(--color-success)]'
const CTA_BUTTON_CLASSES = 'w-full text-size-base font-normal sm:w-[220px]'

export default function AboutPage() {
  const navigate = useNavigate()
  const isAuthenticated = Boolean(getAuthUser())

  return (
    <main className="flex-1">
      <header className={`border-b border-muted bg-card ${SECTION_CLASSES} text-center`}>
        <div className={WRAPPER_CLASSES}>
          <h1 className="mb-space-md text-h1">{PROJECT_INTRO.headline}</h1>
          <p className="mx-auto mb-space-xl max-w-[600px] text-muted-foreground">
            {PROJECT_INTRO.lead}
          </p>
          <div className="flex flex-wrap justify-center gap-space-sm">
            <Button
              size="lg"
              className={CTA_BUTTON_CLASSES}
              onClick={() => navigate(ROUTES.REGISTER)}
            >
              Начать обучение
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={CTA_BUTTON_CLASSES}
              onClick={() => navigate(ROUTES.HOME)}
            >
              Искать навыки
            </Button>
          </div>
        </div>
      </header>

      <section className={SECTION_CLASSES} aria-labelledby="about-title">
        <div className={`${WRAPPER_CLASSES} grid items-start gap-space-2xl lg:grid-cols-[1fr_360px]`}>
          <div>
            <h2 id="about-title" className={`${HEADING_CLASSES} lg:text-left`}>
              Что такое SkillSwap?
            </h2>
            <p className="text-muted-foreground">{PROJECT_DESCRIPTION}</p>
          </div>
          <div className="grid gap-space-sm">
            {PROJECT_STATS.map(stat => (
              <div key={stat.id} className={`${CARD_CLASSES} text-center shadow-shadow-sm`}>
                <span className={`block text-h1 font-medium ${ACCENT_TEXT_CLASSES}`}>
                  {stat.value}
                </span>
                <span className="block text-size-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`border-y border-muted bg-card ${SECTION_CLASSES}`}
        aria-labelledby="features-title"
      >
        <div className={WRAPPER_CLASSES}>
          <h2 id="features-title" className={HEADING_CLASSES}>
            Основные функции
          </h2>
          <div className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map(feature => (
              <div
                key={feature.id}
                className="rounded-radius-lg border border-muted bg-background p-space-lg transition-colors hover:border-primary"
              >
                <span className="mb-space-sm block text-[28px] leading-none" aria-hidden="true">
                  {feature.icon}
                </span>
                <h3 className="mb-space-xs text-h4">{feature.title}</h3>
                <p className="text-size-sm text-muted-foreground">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION_CLASSES} aria-labelledby="reviews-title">
        <div className={WRAPPER_CLASSES}>
          <h2 id="reviews-title" className={HEADING_CLASSES}>
            Отзывы пользователей
          </h2>
          <div className="grid gap-space-md md:grid-cols-2">
            {USER_REVIEWS.map(review => (
              <blockquote key={review.id} className={`${CARD_CLASSES} shadow-shadow-sm`}>
                <div className="mb-space-sm flex items-center gap-space-sm">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-size-sm font-medium text-primary-foreground"
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>
                  <div className="flex flex-col">
                    <cite className="text-size-base font-medium not-italic">{review.name}</cite>
                    <span className="text-caption text-muted-foreground">{review.role}</span>
                  </div>
                </div>
                <p className="text-size-sm text-muted-foreground">«{review.text}»</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`border-t border-muted bg-card ${SECTION_CLASSES}`}
        aria-labelledby="contacts-title"
      >
        <div className={WRAPPER_CLASSES}>
          <h2 id="contacts-title" className={HEADING_CLASSES}>
            Связаться с нами
          </h2>
          <p className="mx-auto mb-space-xl max-w-[520px] text-center text-size-sm text-muted-foreground">
            Есть вопросы, предложения или хотите стать частью команды? Мы всегда на связи.
          </p>
          <address className="mx-auto grid max-w-[360px] gap-space-md not-italic md:max-w-none md:grid-cols-3">
            {CONTACTS.map(contact => (
              <a
                key={contact.label}
                href={contact.href}
                className="flex flex-col items-center gap-space-xs rounded-radius-lg border border-muted bg-background p-space-lg transition-colors hover:border-primary"
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <span className="text-caption font-medium tracking-wider text-muted-foreground uppercase">
                  {contact.label}
                </span>
                <span className="text-size-base font-medium break-all">{contact.value}</span>
              </a>
            ))}
          </address>
        </div>
      </section>

      <section className={SECTION_CLASSES} aria-labelledby="cta-title">
        <div className={WRAPPER_CLASSES}>
          <div className="mx-auto max-w-[600px] rounded-radius-lg border border-primary bg-secondary p-space-xl text-center md:p-space-2xl">
            <h2 id="cta-title" className="mb-space-sm text-h2">
              Присоединяйтесь к сообществу
            </h2>
            <p className="mb-space-lg text-size-sm text-muted-foreground">
              Начните обмениваться знаниями уже сегодня. Регистрация занимает меньше минуты.
            </p>
            <div className="flex flex-wrap justify-center gap-space-sm">
              {!isAuthenticated && (
                <Button
                  size="lg"
                  className={CTA_BUTTON_CLASSES}
                  onClick={() => navigate(ROUTES.REGISTER)}
                >
                  Создать аккаунт
                </Button>
              )}
              <Button
                size="lg"
                variant={isAuthenticated ? 'default' : 'outline'}
                className={CTA_BUTTON_CLASSES}
                onClick={() => navigate(ROUTES.HOME)}
              >
                Смотреть навыки
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

import styles from './about.module.scss';
import { useNavigate } from 'react-router-dom';
import { useScreenSize, useAppSelector } from '@/shared/hooks';
import { selectIsAuthenticated } from '@/app/store/slices';
import { Button } from '@/shared/ui';


const PROJECT_INTRO = {
  headline: 'SkillSwap — платформа взаимного обучения',
  lead: 'Мы объединяем людей, которые хотят учиться и учить. Без денег, без посредников — только честный обмен знаниями.',
};

const PROJECT_DESCRIPTION =
  'SkillSwap — это цифровое сообщество, где каждый участник может предложить свою экспертизу в обмен на чужую. ' +
  'Проект родился из идеи, что лучший способ закрепить материал — объяснить его другому. ' +
  'Мы создаём экосистему, в которой обучение становится социальным, доступным и взаимовыгодным процессом.';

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
];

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
];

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
];


const AboutPage = () => {
  const navigate = useNavigate();
  const { isMobile } = useScreenSize();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <article className={styles.page}>
      {/* Hero */}
      <header className={styles.hero}>
        <div className={styles.wrapper}>
          <h1 className={styles.heroHeadline}>{PROJECT_INTRO.headline}</h1>
          <p className={styles.heroLead}>{PROJECT_INTRO.lead}</p>
          <div className={styles.heroActions}>
            <Button
              variant="primary"
              width={isMobile ? '100%' : '220px'}
              onClick={() => navigate('/register')}
            >
              Начать обучение
            </Button>
            <Button
              variant="secondary"
              width={isMobile ? '100%' : '220px'}
              onClick={() => navigate('/')}
            >
              Искать навыки
            </Button>
          </div>
        </div>
      </header>

      {/* About */}
      <section className={styles.about} aria-labelledby="about-title">
        <div className={styles.wrapper}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <h2 id="about-title" className={styles.sectionHeading}>
                Что такое SkillSwap?
              </h2>
              <p className={styles.bodyText}>{PROJECT_DESCRIPTION}</p>
            </div>
            <div className={styles.aboutStats}>
              <div className={styles.statCard}>
                <span className={styles.statValue}>500+</span>
                <span className={styles.statLabel}>активных пользователей</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>1 200+</span>
                <span className={styles.statLabel}>успешных обменов</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>50+</span>
                <span className={styles.statLabel}>навыков в каталоге</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features} aria-labelledby="features-title">
        <div className={styles.wrapper}>
          <h2 id="features-title" className={styles.sectionHeading}>
            Основные функции
          </h2>
          <div className={styles.featuresGrid}>
            {CORE_FEATURES.map((f) => (
              <div key={f.id} className={styles.featureCard}>
                <div className={styles.featureIcon} aria-hidden="true">
                  {f.icon}
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureText}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials} aria-labelledby="reviews-title">
        <div className={styles.wrapper}>
          <h2 id="reviews-title" className={styles.sectionHeading}>
            Отзывы пользователей
          </h2>
          <div className={styles.testimonialsGrid}>
            {USER_REVIEWS.map((r) => (
              <blockquote key={r.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewAvatar} aria-hidden="true">
                    {r.initials}
                  </div>
                  <div className={styles.reviewMeta}>
                    <cite className={styles.reviewAuthor}>{r.name}</cite>
                    <span className={styles.reviewRole}>{r.role}</span>
                  </div>
                </div>
                <p className={styles.reviewText}>«{r.text}»</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section className={styles.contacts} aria-labelledby="contacts-title">
        <div className={styles.wrapper}>
          <h2 id="contacts-title" className={styles.sectionHeading}>
            Связаться с нами
          </h2>
          <p className={styles.contactsLead}>
            Есть вопросы, предложения или хотите стать частью команды? Мы всегда на связи.
          </p>
          <address className={styles.contactsGrid}>
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className={styles.contactCard}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <span className={styles.contactLabel}>{c.label}</span>
                <span className={styles.contactValue}>{c.value}</span>
              </a>
            ))}
          </address>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={styles.wrapper}>
          <div className={styles.ctaBox}>
            <h2 id="cta-title" className={styles.ctaHeading}>
              Присоединяйтесь к сообществу
            </h2>
            <p className={styles.ctaText}>
              Начните обмениваться знаниями уже сегодня. Регистрация занимает меньше минуты.
            </p>
            <div className={styles.ctaActions}>
              {!isAuthenticated && (
                <Button
                  variant="primary"
                  width={isMobile ? '100%' : '240px'}
                  onClick={() => navigate('/register')}
                >
                  Создать аккаунт
                </Button>
              )}
              <Button
                variant={isAuthenticated ? 'primary' : 'secondary'}
                width={isMobile ? '100%' : '240px'}
                onClick={() => navigate('/')}
              >
                Смотреть навыки
              </Button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default AboutPage;
export { AboutPage };

import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import type { Skill, UserCardUser } from '@/shared/types'
import { UserCard } from '../components/UserCard'

const avatar =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112">
      <rect width="112" height="112" fill="#DEEBC5"/>
      <circle cx="56" cy="44" r="20" fill="#ABD27A"/>
      <path d="M16 112c0-22 18-40 40-40s40 18 40 40z" fill="#ABD27A"/>
    </svg>`,
  )

const createSkill = (id: string, name: string, color: string): Skill => ({
  id,
  name,
  description: `Навык «${name}»`,
  type: 'teach',
  category: 'Разное',
  tags: [],
  images: [],
  color,
  imageUrl: null,
  authorId: 'user-1',
  createdAt: '2025-01-15T10:00:00.000Z',
})

const baseUser: UserCardUser = {
  id: 'user-1',
  avatarUrl: avatar,
  name: 'Мария Петрова',
  location: 'Санкт-Петербург',
  age: '28',
  gender: 'Женский',
  likeCount: 12,
  aboutMe: 'Иллюстратор, люблю акварель и долгие прогулки.',
  email: 'maria@example.com',
  skillCanTeach: createSkill('skill-1', 'Рисование и иллюстрация', '#F7E7F2'),
  subcategoriesWantToLearn: [
    createSkill('skill-2', 'Английский', '#EBE5C5'),
    createSkill('skill-3', 'Тайм-менеджмент', '#EEE7F7'),
  ],
  favouriteSkills: [],
  isLiked: false,
}

const meta = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    docs: {
      description: {
        component:
          'Карточка пользователя в каталоге. Показывает навык, которому человек может научить, ' +
          'и до двух навыков, которые он хочет освоить;' +
          'Цвет тега берётся из `skill.color`.',
      },
    },
  },
  argTypes: {
    user: { control: 'object' },
    className: { control: 'text' },
  },
  args: {
    user: baseUser,
    onLearnMore: fn(),
    onClick: fn(),
    onLike: fn(),
  },
} satisfies Meta<typeof UserCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Liked: Story = {
  name: 'В избранном',
  args: { user: { ...baseUser, isLiked: true } },
}

export const ManySkillsToLearn: Story = {
  name: 'Много навыков для изучения',
  args: {
    user: {
      ...baseUser,
      subcategoriesWantToLearn: [
        createSkill('skill-2', 'Английский', '#EBE5C5'),
        createSkill('skill-3', 'Тайм-менеджмент', '#EEE7F7'),
        createSkill('skill-4', 'Фотография', '#F7E7F2'),
        createSkill('skill-5', 'Йога', '#E9F7E7'),
      ],
    },
  },
}

export const EmptySkills: Story = {
  name: 'Навыки не указаны',
  args: {
    user: { ...baseUser, skillCanTeach: null, subcategoriesWantToLearn: [] },
  },
}

export const LongName: Story = {
  name: 'Длинные значения',
  args: {
    user: {
      ...baseUser,
      name: 'Александра Константинопольская-Задунайская',
      location: 'Петропавловск-Камчатский',
      skillCanTeach: createSkill(
        'skill-1',
        'Подготовка к международным экзаменам IELTS и TOEFL',
        '#EBE5C5',
      ),
    },
  },
}

export const WithoutLearnMore: Story = {
  name: 'Без кнопки «Подробнее»',
  args: { onLearnMore: undefined },
}

export const Grid: Story = {
  name: 'Сетка карточек',
  parameters: { layout: 'padded' },
  render: (args) => (
    <div className="flex flex-wrap gap-6">
      {['Мария Петрова', 'Иван Соколов', 'Ольга Кузнецова'].map((name, index) => (
        <UserCard
          {...args}
          key={name}
          user={{ ...baseUser, id: `user-${index}`, name, isLiked: index === 1 }}
        />
      ))}
    </div>
  ),
}

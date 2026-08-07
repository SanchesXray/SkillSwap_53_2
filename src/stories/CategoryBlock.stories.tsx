import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Category } from '@/shared/types'
import { CategoryBlock } from '../components/CategoryBlock/CategoryBlock'

const languagesCategory: Category = {
  id: 'languages',
  title: 'Иностранные языки',
  icon: '/assets/nav-icons/languages-icon.svg',
  color: '#EBE5C5',
  href: '/',
  subcategories: [
    { id: 'en', name: 'Английский', categoryId: 'languages' },
    { id: 'fr', name: 'Французский', categoryId: 'languages' },
    { id: 'es', name: 'Испанский', categoryId: 'languages' },
    { id: 'de', name: 'Немецкий', categoryId: 'languages' },
    { id: 'zh', name: 'Китайский', categoryId: 'languages' },
  ],
}

const meta = {
  title: 'Components/CategoryBlock',
  component: CategoryBlock,
  parameters: {
    docs: {
      description: {
        component:
          'Категория со списком подкатегорий - используется в выпадающем меню «Все навыки».' +
          'Цвет кружка с иконкой приходит из `category.color`.',
      },
    },
  },
  args: {
    category: languagesCategory,
  },
} satisfies Meta<typeof CategoryBlock>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Business: Story = {
  name: 'Бизнес и карьера',
  args: {
    category: {
      id: 'business',
      title: 'Бизнес и карьера',
      icon: '/assets/nav-icons/business-icon.svg',
      color: '#EEE7F7',
      href: '/',
      subcategories: [
        { id: 'team', name: 'Управление командой', categoryId: 'business' },
        { id: 'marketing', name: 'Маркетинг и реклама', categoryId: 'business' },
        { id: 'sales', name: 'Продажи и переговоры', categoryId: 'business' },
      ],
    },
  },
}

export const WithoutSubcategories: Story = {
  name: 'Без подкатегорий',
  args: {
    category: { ...languagesCategory, subcategories: [] },
  },
}

export const InMenuGrid: Story = {
  name: 'Сетка меню',
  parameters: { layout: 'padded' },
  globals: { backgrounds: { value: 'surface' } },
  render: (args) => (
    <ul className="grid max-w-4xl grid-cols-2 gap-6 rounded-radius-lg bg-white p-6">
      {[
        args.category,
        {
          id: 'health',
          title: 'Здоровье и лайфстайл',
          icon: '/assets/nav-icons/health-icon.svg',
          color: '#E9F7E7',
          href: '/',
          subcategories: [
            { id: 'yoga', name: 'Йога и медитация', categoryId: 'health' },
            { id: 'food', name: 'Питание и ЗОЖ', categoryId: 'health' },
            { id: 'sleep', name: 'Сон и восстановление', categoryId: 'health' },
          ],
        } satisfies Category,
      ].map((category) => (
        <li key={category.id}>
          <CategoryBlock category={category} />
        </li>
      ))}
    </ul>
  ),
}

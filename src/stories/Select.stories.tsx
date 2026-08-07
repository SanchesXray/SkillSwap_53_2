import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { GENDER_OPTIONS } from '@/shared/lib/constants'
import { Label } from '../shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../shared/ui/select'

const meta = {
  title: 'Shared UI/Select',
  component: Select,
  subcomponents: { SelectTrigger, SelectContent, SelectItem, SelectValue },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Выпадающий список на `@base-ui/react/select`. `SelectValue` принимает функцию, ' +
          'которая по значению возвращает подпись - так в формах отображается название ' +
          'категории по её `id`.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80 pb-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

const CATEGORIES = [
  { id: 'business', title: 'Бизнес и карьера' },
  { id: 'languages', title: 'Иностранные языки' },
  { id: 'home', title: 'Дом и уют' },
  { id: 'creativity', title: 'Творчество и искусство' },
  { id: 'education', title: 'Образование и развитие' },
  { id: 'health', title: 'Здоровье и лайфстайл' },
]

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="category">Категория навыка</Label>
      <Select>
        <SelectTrigger id="category" className="justify-between">
          <SelectValue>
            {(value: string | null) =>
              CATEGORIES.find((category) => category.id === value)?.title ?? 'Выберите категорию'
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {CATEGORIES.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithValue: Story = {
  name: 'С выбранным значением',
  render: () => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="gender">Пол</Label>
      <Select defaultValue="female">
        <SelectTrigger id="gender" className="justify-between">
          <SelectValue>
            {(value: string | null) =>
              GENDER_OPTIONS.find((option) => option.value === value)?.label ?? 'Не указан'
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {GENDER_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Invalid: Story = {
  name: 'С ошибкой',
  render: () => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="category-invalid">Категория навыка</Label>
      <Select>
        <SelectTrigger
          id="category-invalid"
          aria-invalid
          className="justify-between border-destructive"
        >
          <SelectValue>{() => 'Выберите категорию'}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {CATEGORIES.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-caption text-destructive">Выберите категорию</span>
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Отключённый',
  render: () => (
    <Select disabled defaultValue="business">
      <SelectTrigger className="justify-between">
        <SelectValue>
          {(value: string | null) =>
            CATEGORIES.find((category) => category.id === value)?.title ?? 'Выберите категорию'
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {CATEGORIES.map((category) => (
          <SelectItem key={category.id} value={category.id}>
            {category.title}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
}

function DependentSelectsExample() {
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [subcategoryId, setSubcategoryId] = useState<string | null>(null)

  const subcategories: Record<string, { id: string; name: string }[]> = {
    languages: [
      { id: 'en', name: 'Английский' },
      { id: 'fr', name: 'Французский' },
      { id: 'de', name: 'Немецкий' },
    ],
    business: [
      { id: 'sales', name: 'Продажи и переговоры' },
      { id: 'brand', name: 'Личный бренд' },
    ],
  }

  const currentSubcategories = categoryId ? (subcategories[categoryId] ?? []) : []

  return (
    <div className="flex flex-col gap-space-md">
      <div className="flex flex-col gap-space-xs">
        <Label htmlFor="dep-category">Категория</Label>
        <Select
          value={categoryId}
          onValueChange={(value) => {
            setCategoryId(value as string)
            setSubcategoryId(null)
          }}
        >
          <SelectTrigger id="dep-category" className="justify-between">
            <SelectValue>
              {(value: string | null) =>
                CATEGORIES.find((category) => category.id === value)?.title ?? 'Выберите категорию'
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-space-xs">
        <Label htmlFor="dep-subcategory">Подкатегория</Label>
        <Select
          value={subcategoryId}
          onValueChange={(value) => setSubcategoryId(value as string)}
          disabled={!currentSubcategories.length}
        >
          <SelectTrigger id="dep-subcategory" className="justify-between">
            <SelectValue>
              {(value: string | null) =>
                currentSubcategories.find((item) => item.id === value)?.name ??
                'Выберите подкатегорию'
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {currentSubcategories.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export const Dependent: Story = {
  name: 'Связанные списки',
  render: () => <DependentSelectsExample />,
}

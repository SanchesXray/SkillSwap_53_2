import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeartIcon, PlusIcon } from 'lucide-react'
import { Button } from '../shared/ui/button'

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const
const textSizes = ['xs', 'sm', 'default', 'lg'] as const
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const

const meta = {
  title: 'Shared UI/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'Базовая кнопка проекта: примитив `@base-ui/react/button` + варианты на `cva`.' +
          'В макетах чаще всего используется `variant="default"` (зелёная заливка) и' +
          '`variant="outline"` для второстепенных действий.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: variants, description: 'Визуальный вариант' },
    size: {
      control: 'select',
      options: [...textSizes, ...iconSizes],
      description: 'Размер. Варианты `icon-*` рассчитаны на кнопку без текста',
    },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Предложить обмен',
    variant: 'default',
    size: 'default',
    disabled: false,
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  name: 'Все варианты',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  name: 'Размеры',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {textSizes.map((size) => (
          <Button {...args} key={size} size={size}>
            {size}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {iconSizes.map((size) => (
          <Button {...args} key={size} size={size} aria-label={`Добавить (${size})`}>
            <PlusIcon />
          </Button>
        ))}
      </div>
    </div>
  ),
}

export const WithIcon: Story = {
  name: 'С иконкой',
  args: {
    children: (
      <>
        <HeartIcon />В избранное
      </>
    ),
  },
}

export const Disabled: Story = {
  name: 'Отключённая',
  args: { disabled: true },
}

export const InForm: Story = {
  name: 'В форме',
  render: (args) => (
    <div className="grid w-80 grid-cols-2 gap-2">
      <Button {...args} variant="outline" className="h-12">
        Назад
      </Button>
      <Button {...args} variant="default" className="h-12">
        Продолжить
      </Button>
    </div>
  ),
}

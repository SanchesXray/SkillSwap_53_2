import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../shared/ui/input'
import { Label } from '../shared/ui/label'

const meta = {
  title: 'Shared UI/Input',
  component: Input,
  parameters: {
    docs: {
      description: {
        component: 'Однострочное поле ввода высотой 48px. Используется во всех формах проекта.',
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel'],
    },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    'aria-invalid': { control: 'boolean', name: 'aria-invalid' },
  },
  args: {
    placeholder: 'Введите значение',
    type: 'text',
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLabel: Story = {
  name: 'С подписью',
  render: (args) => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="email">Электронная почта</Label>
      <Input {...args} id="email" type="email" placeholder="name@example.com" />
    </div>
  ),
}

export const Filled: Story = {
  name: 'С значением',
  args: { defaultValue: 'Иван Иванов' },
}

export const Invalid: Story = {
  name: 'С ошибкой',
  render: (args) => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="email-invalid">Электронная почта</Label>
      <Input
        {...args}
        id="email-invalid"
        type="email"
        defaultValue="не-почта"
        aria-invalid
        className="border-destructive"
      />
      <span className="text-caption text-destructive">Введите корректный email</span>
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Отключённое',
  args: { disabled: true, defaultValue: 'Недоступно для ввода' },
}

export const Search: Story = {
  name: 'Поиск (как в шапке)',
  render: (args) => (
    <div className="relative h-12 w-full">
      <img
        src={`${import.meta.env.BASE_URL}assets/search-icon.svg`}
        className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
        draggable="false"
        alt="Поиск"
      />
      <Input {...args} type="search" placeholder="Искать навык" className="h-full pl-9" />
    </div>
  ),
}

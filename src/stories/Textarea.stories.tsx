import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../shared/ui/label'
import { Textarea } from '../shared/ui/textarea'

const meta = {
  title: 'Shared UI/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          'Многострочное поле. Растягивание отключено (`resize-none`), высота задаётся классами.',
      },
    },
  },
  argTypes: {
    placeholder: { control: 'text' },
    rows: { control: { type: 'number', min: 2, max: 12 } },
    disabled: { control: 'boolean' },
  },
  args: {
    placeholder: 'Коротко опишите, чему вы можете научить',
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLabel: Story = {
  name: 'С подписью',
  render: (args) => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="about">О себе</Label>
      <Textarea {...args} id="about" className="min-h-32" />
    </div>
  ),
}

export const Filled: Story = {
  name: 'С текстом',
  args: {
    defaultValue:
      'Работаю иллюстратором пять лет. Научу рисовать в Procreate: от базовых форм ' +
      'до готовой иллюстрации. Взамен хочу подтянуть английский.',
    className: 'min-h-32',
  },
}

export const Invalid: Story = {
  name: 'С ошибкой',
  render: (args) => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="about-invalid">О себе</Label>
      <Textarea {...args} id="about-invalid" aria-invalid />
      <span className="text-caption text-destructive">Заполните описание навыка</span>
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Отключённое',
  args: { disabled: true, defaultValue: 'Недоступно для редактирования' },
}

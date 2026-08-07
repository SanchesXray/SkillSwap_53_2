import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { DatePicker } from '../shared/ui/date-picker'
import { Label } from '../shared/ui/label'

const meta = {
  title: 'Shared UI/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Выбор даты: поле-триггер + календарь в поповере. Компонент управляемый -' +
          'значение приходит через `value`, изменение через `onChange` (кнопка «Выбрать»).',
      },
    },
  },
  argTypes: {
    value: { control: false, description: 'Выбранная дата или `null`' },
    placeholder: { control: 'text' },
    'aria-invalid': { control: 'boolean', name: 'aria-invalid' },
  },
  args: {
    value: null,
    placeholder: 'дд.мм.гггг',
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-80 pb-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {
  name: 'Пустой',
}

export const WithValue: Story = {
  name: 'С датой',
  args: { value: new Date(1995, 4, 17) },
}

export const Invalid: Story = {
  name: 'С ошибкой',
  render: (args) => (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="birth-date">Дата рождения</Label>
      <DatePicker {...args} id="birth-date" aria-invalid />
      <span className="text-caption text-destructive">Укажите дату рождения</span>
    </div>
  ),
}

function ControlledExample() {
  const [date, setDate] = useState<Date | null>(null)

  return (
    <div className="flex flex-col gap-space-xs">
      <Label htmlFor="controlled-date">Дата рождения</Label>
      <DatePicker id="controlled-date" value={date} onChange={setDate} />
      <span className="text-caption text-muted-foreground">
        Выбрано: {date ? date.toLocaleDateString('ru-RU') : '-'}
      </span>
    </div>
  )
}

export const Controlled: Story = {
  name: 'Управляемый',
  render: () => <ControlledExample />,
}

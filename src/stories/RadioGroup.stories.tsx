import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Label } from '../shared/ui/label'
import { RadioGroup, RadioGroupItem } from '../shared/ui/radio-group'

const meta = {
  title: 'Shared UI/RadioGroup',
  component: RadioGroup,
  subcomponents: { RadioGroupItem },
  parameters: {
    docs: {
      description: {
        component:
          'Группа радиокнопок на `@base-ui/react/radio-group`. Применяется в фильтрах каталога ' +
          '(роль, пол) и в формах регистрации.',
      },
    },
  },
  args: {
    disabled: false,
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

const ROLE_OPTIONS = [
  { value: 'all', label: 'Всё' },
  { value: 'learn', label: 'Хочу научиться' },
  { value: 'teach', label: 'Могу научить' },
]

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="all" className="w-64">
      {ROLE_OPTIONS.map((option) => (
        <div key={option.value} className="flex items-center gap-2">
          <RadioGroupItem id={`role-${option.value}`} value={option.value} />
          <Label htmlFor={`role-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
}

export const Disabled: Story = {
  name: 'Отключённая группа',
  args: { disabled: true },
  render: Default.render,
}

function ControlledExample() {
  const [gender, setGender] = useState('any')

  return (
    <div className="flex w-64 flex-col gap-3">
      <RadioGroup value={gender} onValueChange={(value) => setGender(String(value))}>
        {[
          { value: 'any', label: 'Не имеет значения' },
          { value: 'male', label: 'Мужской' },
          { value: 'female', label: 'Женский' },
        ].map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <RadioGroupItem id={`gender-${option.value}`} value={option.value} />
            <Label htmlFor={`gender-${option.value}`}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
      <span className="text-caption text-muted-foreground">Значение: {gender}</span>
    </div>
  )
}

export const Controlled: Story = {
  name: 'Управляемая',
  render: () => <ControlledExample />,
}

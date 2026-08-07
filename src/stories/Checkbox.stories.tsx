import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox } from '../shared/ui/checkbox'
import { Label } from '../shared/ui/label'

const meta = {
  title: 'Shared UI/Checkbox',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'Чекбокс на `@base-ui/react/checkbox`. В отмеченном состоянии заливается фирменным зелёным.',
      },
    },
  },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
  args: {
    disabled: false,
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { defaultChecked: false },
}

export const Checked: Story = {
  name: 'Отмечен',
  args: { defaultChecked: true },
}

export const Indeterminate: Story = {
  name: 'Промежуточный',
  args: { indeterminate: true },
}

export const Disabled: Story = {
  name: 'Отключён',
  render: (args) => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox {...args} id="disabled-off" disabled />
        <Label htmlFor="disabled-off">Отключён и не отмечен</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox {...args} id="disabled-on" disabled defaultChecked />
        <Label htmlFor="disabled-on">Отключён и отмечен</Label>
      </div>
    </div>
  ),
}

const FILTER_OPTIONS = ['Английский', 'Французский', 'Испанский', 'Немецкий']

function FilterGroupExample() {
  const [selected, setSelected] = useState<string[]>(['Английский'])

  const toggle = (option: string, checked: boolean) =>
    setSelected((prev) => (checked ? [...prev, option] : prev.filter((item) => item !== option)))

  return (
    <div className="flex w-64 flex-col gap-3">
      <span className="text-size-sm font-medium">Иностранные языки</span>
      {FILTER_OPTIONS.map((option) => (
        <div key={option} className="flex items-center gap-2">
          <Checkbox
            id={`filter-${option}`}
            checked={selected.includes(option)}
            onCheckedChange={(checked) => toggle(option, checked)}
          />
          <Label htmlFor={`filter-${option}`}>{option}</Label>
        </div>
      ))}
      <span className="text-caption text-muted-foreground">
        Выбрано: {selected.length ? selected.join(', ') : '-'}
      </span>
    </div>
  )
}

export const FilterGroup: Story = {
  name: 'Группа фильтров',
  render: () => <FilterGroupExample />,
}

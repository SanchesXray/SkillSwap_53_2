import type { Meta, StoryObj } from '@storybook/react-vite'

import { StepProgress } from '../shared/ui/step-progress'

const meta = {
  title: 'Shared UI/StepProgress',
  component: StepProgress,
  parameters: {
    docs: {
      description: {
        component: 'Индикатор шагов регистрации: подпись «Шаг N из M» и полоски прогресса.',
      },
    },
  },
  argTypes: {
    currentStep: { control: { type: 'range', min: 1, max: 4, step: 1 } },
    totalSteps: { control: { type: 'range', min: 2, max: 6, step: 1 } },
  },
  args: {
    currentStep: 1,
    totalSteps: 3,
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StepProgress>

export default meta

type Story = StoryObj<typeof meta>

export const FirstStep: Story = {
  name: 'Первый шаг',
}

export const MiddleStep: Story = {
  name: 'Второй шаг',
  args: { currentStep: 2 },
}

export const LastStep: Story = {
  name: 'Последний шаг',
  args: { currentStep: 3 },
}

export const AllSteps: Story = {
  name: 'Все состояния',
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      {Array.from({ length: args.totalSteps }, (_, index) => (
        <StepProgress key={index} currentStep={index + 1} totalSteps={args.totalSteps} />
      ))}
    </div>
  ),
}

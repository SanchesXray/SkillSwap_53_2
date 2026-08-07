import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo } from '../shared/ui/logo'

const meta = {
  title: 'Shared UI/Logo',
  component: Logo,
  parameters: {
    docs: {
      description: {
        component: 'Логотип SkillSwap: значок 40×40 и название. Используется в шапке и подвале.',
      },
    },
  },
} satisfies Meta<typeof Logo>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OnSurface: Story = {
  name: 'На белой подложке',
  globals: { backgrounds: { value: 'surface' } },
  render: () => (
    <div className="rounded-radius-lg bg-white p-8">
      <Logo />
    </div>
  ),
}

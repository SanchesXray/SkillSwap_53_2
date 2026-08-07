import type { Meta, StoryObj } from '@storybook/react-vite'
import { Footer } from '../components/Footer'

const meta = {
  title: 'Components/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Подвал сайта: логотип, год и три колонки ссылок. Ссылки - `Link` из react-router,' +
          'роутер подключён глобальным декоратором Storybook.',
      },
    },
  },
} satisfies Meta<typeof Footer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Mobile: Story = {
  name: 'Мобильная ширина',
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

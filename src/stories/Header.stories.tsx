import type { Meta, StoryObj } from '@storybook/react-vite'
import { Header } from '../components/Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Шапка сайта: логотип, навигация, поиск, уведомления и кнопки авторизации.\n\n' +
          'Пункт меню «Все навыки» подтягивает категории из API `getCategories`.' +
          'Чтобы список не был пустым, запустите мок-сервер: `npm run server`.',
      },
    },
  },
} satisfies Meta<typeof Header>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithNotifications: Story = {
  name: 'С уведомлениями',
  globals: { backgrounds: { value: 'surface' } },
}

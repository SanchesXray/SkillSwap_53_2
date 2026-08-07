import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationBanner } from '../components/NotificationsBanner'

const meta = {
  title: 'Components/NotificationBanner',
  component: NotificationBanner,
  parameters: {
    docs: {
      description: {
        component:
          'Всплывающие баннеры с предложениями обмена. Список берётся из локального' +
          '`notifications.data.ts`, поэтому у компонента нет пропсов - история показывает' +
          'его в том виде, в каком он попадает на страницу.',
      },
    },
  },
} satisfies Meta<typeof NotificationBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OverPage: Story = {
  name: 'Поверх страницы',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="relative min-h-96 bg-background p-8">
      <h2>Каталог навыков</h2>
      <p className="mt-2 max-w-lg text-muted-foreground">
        Контент страницы, поверх которого показываются уведомления.
      </p>
      <div className="absolute top-8 right-8">
        <NotificationBanner />
      </div>
    </div>
  ),
}

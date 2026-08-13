import type { Meta, StoryObj } from '@storybook/react-vite'
import { SuccessModal } from '../components/SuccessModal'

const meta: Meta<typeof SuccessModal> = {
  title: 'Components/SuccessModal',
  component: SuccessModal,
  parameters: {
    docs: {
      description: {
        component:
          'Окно с подтверждением, что предложение создано. Компонент включает собственный' +
          'триггер - нажмите «Открыть модальное окно», чтобы увидеть содержимое.',
      },
    },
  },

  args: {
    open: true,
    onOpenChange: () => {},
    title: 'Ваше предложение создано',
    description: 'Теперь вы можете предложить обмен',
    buttonText: 'Готово',
    icon: '/assets/icons/person-icon.svg',
  },
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    title: 'Ваше предложение создано',
    description: 'Теперь вы можете предложить обмен',
    buttonText: 'Готово',
    icon: '/assets/icons/person-icon.svg',
  },
}

export const ExchangeSuccess: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    title: 'Вы предложили обмен',
    description: 'Вы предложили обмен навыком "Игра на барабанах". Теперь дождитесь подтверждения. Вам придёт уведомление.',
    buttonText: 'Готово',
    icon: '/assets/icons/person-icon.svg',
  },
}

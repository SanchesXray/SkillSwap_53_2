import type { Meta, StoryObj } from '@storybook/react-vite'
import { SuccessModal } from '../components/SuccessModal'

const meta = {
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
} satisfies Meta<typeof SuccessModal>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

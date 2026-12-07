import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../shared/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../shared/ui/dialog'
import { Input } from '../shared/ui/input'
import { Label } from '../shared/ui/label'

const meta = {
  title: 'Shared UI/Dialog',
  component: Dialog,
  subcomponents: { DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter },
  parameters: {
    docs: {
      description: {
        component:
          'Модальное окно на `@base-ui/react/dialog`. Триггер задаётся через проп `render` -' +
          'в него можно передать любой элемент, например `Button`.',
      },
    },
  },
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline">Открыть окно</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Предложить обмен</DialogTitle>
          <DialogDescription>
            Пользователь получит уведомление и сможет принять или отклонить предложение.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Отмена</Button>} />
          <DialogClose render={<Button>Отправить</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const WithoutCloseButton: Story = {
  name: 'Без крестика',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline">Открыть окно</Button>} />
      <DialogContent showCloseButton={false} className="flex flex-col items-center gap-8 py-12">
        <img src={`${import.meta.env.BASE_URL}assets/icons/person-icon.svg`}alt="" className="size-20" />
        <DialogHeader>
          <DialogTitle className="text-center text-h2">Ваше предложение создано</DialogTitle>
          <DialogDescription className="text-center text-body">
            Теперь вы можете предложить обмен
          </DialogDescription>
        </DialogHeader>
        <DialogClose render={<Button className="h-12 w-full">Готово</Button>} />
      </DialogContent>
    </Dialog>
  ),
}

export const WithForm: Story = {
  name: 'С формой',
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline">Редактировать профиль</Button>} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Редактирование профиля</DialogTitle>
          <DialogDescription>Изменения сохранятся сразу после подтверждения.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-space-md py-2">
          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="dialog-name">Имя</Label>
            <Input id="dialog-name" defaultValue="Мария" />
          </div>
          <div className="flex flex-col gap-space-xs">
            <Label htmlFor="dialog-city">Город</Label>
            <Input id="dialog-city" defaultValue="Санкт-Петербург" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Отмена</Button>} />
          <DialogClose render={<Button>Сохранить</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const Opened: Story = {
  name: 'Открытое по умолчанию',
  render: (args) => (
    <Dialog {...args} defaultOpen>
      <DialogTrigger render={<Button variant="outline">Открыть окно</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Удалить навык?</DialogTitle>
          <DialogDescription>Действие нельзя отменить.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Отмена</Button>} />
          <DialogClose render={<Button variant="destructive">Удалить</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

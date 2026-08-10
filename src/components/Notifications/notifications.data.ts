export type Notification = {
  id: number
  user: string
  message: string
  date: string
  isRead: boolean
}

export const notifications: Notification[] = [
  {
    id: 1,
    user: 'Николай',
    message: 'принял ваш обмен',
    date: 'Сегодня',
    isRead: false,
  },
  {
    id: 2,
    user: 'Татьяна',
    message: 'предложила обмен навыками',
    date: 'Сегодня',
    isRead: false,
  },
  {
    id: 3,
    user: 'Олег',
    message: 'посмотрел ваш профиль',
    date: 'Вчера',
    isRead: true,
  },
  {
    id: 4,
    user: 'Игорь',
    message: 'принял ваше предложение',
    date: '12 июня',
    isRead: true,
  },
]
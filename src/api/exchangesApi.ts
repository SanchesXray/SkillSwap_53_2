import type { Exchange, Notification } from '@/shared/types'
import { getDb, saveExchange, saveNotification, delay, newId } from '@/api/mock/mockDb'

export const offerExchange = async (
  skillId: string,
  skillName: string,
  receiverId: string,
  senderId: string,
  message?: string,
): Promise<{ exchange: Exchange; notification: Notification }> => {
  await delay(300)

  const now = new Date().toISOString()

  const exchange: Exchange = {
    id: newId(),
    skillId,
    skillName,
    senderId,
    receiverId,
    message: message || '',
    status: 'pending',
    createdAt: now,
  }
  await saveExchange(exchange)

  const notification: Notification = {
    id: newId(),
    userid: receiverId,
    fromUserId: senderId,
    type: 'exchange_offer' as Notification['type'],
    title: 'Новое предложение обмена!',
    message: `Пользователь предлагает обменяться навыком "${skillName}"`,
    details: message || '',
    read: false,
    exchangeId: exchange.id,
    skillId,
    skillName,
    status: 'pending',
    createdAt: now,
  }
  await saveNotification(notification)

  await saveNotification({
    id: newId(),
    userid: senderId,
    fromUserId: senderId,
    type: 'exchange_offer' as Notification['type'],
    title: 'Предложение отправлено!',
    message: `Вы предложили обмен навыком "${skillName}"`,
    details: 'Ожидайте ответа от пользователя',
    read: false,
    exchangeId: exchange.id,
    skillId,
    skillName,
    status: 'pending',
    createdAt: now,
  })

  return { exchange, notification }
}

export const getUserNotifications = async (userId: string): Promise<Notification[]> => {
  await delay()

  const db = await getDb()
  return (db.notifications ?? [])
    .filter((n) => n.userid === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export const getUnreadNotifications = async (userId: string): Promise<Notification[]> => {
  const notifications = await getUserNotifications(userId)
  return notifications.filter((n) => !n.read)
}

export const respondToExchange = async (
  notificationId: string,
  exchangeId: string,
  status: 'accepted' | 'rejected',
): Promise<{ exchange: Exchange; notification: Notification }> => {
  await delay(300)

  const db = await getDb()

  const exchange = (db.exchanges ?? []).find((e) => e.id === exchangeId)
  if (!exchange) throw new Error('Ошибка обновления обмена')

  const updatedExchange: Exchange = { ...exchange, status }
  await saveExchange(updatedExchange)

  const notification = (db.notifications ?? []).find((n) => n.id === notificationId)
  if (!notification) throw new Error('Ошибка обновления уведомления')

  const updatedNotification: Notification = { ...notification, status, read: true }
  await saveNotification(updatedNotification)

  const title = status === 'accepted' ? 'Обмен принят!' : 'Обмен отклонён'
  const message =
    status === 'accepted'
      ? 'Пользователь принял ваше предложение обмена!'
      : 'Пользователь отклонил ваше предложение обмена'

  await saveNotification({
    id: newId(),
    userid: exchange.senderId,
    fromUserId: exchange.receiverId,
    type: (status === 'accepted' ? 'exchange_accepted' : 'exchange_rejected') as Notification['type'],
    title,
    message,
    details: `Навык: ${exchange.skillName}`,
    read: false,
    exchangeId: exchange.id,
    skillId: exchange.skillId,
    skillName: exchange.skillName,
    status,
    createdAt: new Date().toISOString(),
  })

  return { exchange: updatedExchange, notification: updatedNotification }
}

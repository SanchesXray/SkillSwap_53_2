import type { Notification, NotificationResponse } from '@/shared/types'
import { getDb, saveNotification, delay, newId } from '@/api/mock/mockDb'

export const getUserNotifications = async (userId: string): Promise<NotificationResponse> => {
  await delay()

  const db = await getDb()
  const items = (db.notifications ?? [])
    .filter((n) => n.userid === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((n) => {
      const fromUser = db.users.find((u) => u.id === n.fromUserId)
      return {
        ...n,
        fromUser: fromUser
          ? { id: fromUser.id, name: fromUser.name, avatarUrl: fromUser.avatarUrl }
          : null,
      }
    })

  return {
    items,
    total: items.length,
    unreadCount: items.filter((n) => !n.read).length,
  }
}

export const getUnreadNotifications = async (userId: string): Promise<NotificationResponse> => {
  const response = await getUserNotifications(userId)
  const items = response.items.filter((n) => !n.read)
  return { items, total: items.length, unreadCount: items.length }
}

export const getUnreadCount = async (
  userId: string,
): Promise<{ userId: number; unreadCount: number }> => {
  await delay()

  const db = await getDb()
  const count = (db.notifications ?? []).filter((n) => n.userid === userId && !n.read).length
  return { userId: Number(userId), unreadCount: count }
}

export const markAsRead = async (notificationId: string): Promise<Notification> => {
  await delay(200)

  const db = await getDb()
  const notification = (db.notifications ?? []).find((n) => n.id === notificationId)

  if (!notification) {
    throw new Error('Уведомление не найдено')
  }

  const updated = { ...notification, read: true }
  await saveNotification(updated)
  return updated
}

export const markAllAsRead = async (
  userId: string,
): Promise<{ message: string; count: number }> => {
  await delay(200)

  const db = await getDb()
  const unread = (db.notifications ?? []).filter((n) => n.userid === userId && !n.read)

  for (const notification of unread) {
    await saveNotification({ ...notification, read: true })
  }

  return {
    message: `Отмечено ${unread.length} уведомлений как прочитанные`,
    count: unread.length,
  }
}

export const createNotification = async (
  userId: string,
  fromUserId: string,
  type: string,
  message: string,
  details?: string,
  skillId?: string,
  skillAuthorId?: string,
): Promise<Notification> => {
  await delay(200)

  const notification: Notification = {
    id: newId(),
    userid: userId,
    fromUserId,
    type: type as Notification['type'],
    message,
    details: details || '',
    read: false,
    createdAt: new Date().toISOString(),
    skillId,
    skillAuthorId,
  }

  await saveNotification(notification)
  return notification
}

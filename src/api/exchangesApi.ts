import type { Exchange } from '@/shared/types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const offerExchange = async (
  skillId: string,
  skillName: string,
  receiverId: string,
  senderId: string,
  message?: string
): Promise<{ exchange: Exchange; notification: Notification }> => {
  try {
    // 1. Создаём обмен
    const exchangeResponse = await fetch(`${API_URL}/exchanges`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skillId,
        skillName,
        senderId,
        receiverId,
        message: message || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    })

    if (!exchangeResponse.ok) {
      throw new Error('Ошибка создания обмена')
    }

    const exchange = await exchangeResponse.json()

    // 2. Создаём уведомление для получателя
    const notificationResponse = await fetch(`${API_URL}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: receiverId,
        fromUserId: senderId,
        type: 'exchange_offer',
        title: `Новое предложение обмена!`,
        message: `Пользователь предлагает обменяться навыком "${skillName}"`,
        details: message || '',
        read: false,
        exchangeId: exchange.id,
        skillId: skillId,
        skillName: skillName,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    })

    if (!notificationResponse.ok) {
      throw new Error('Ошибка создания уведомления')
    }

    const notification = await notificationResponse.json()

    // 3. Создаём уведомление для отправителя (подтверждение)
    await fetch(`${API_URL}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: senderId,
        fromUserId: senderId,
        type: 'exchange_offer',
        title: 'Предложение отправлено!',
        message: `Вы предложили обмен навыком "${skillName}"`,
        details: 'Ожидайте ответа от пользователя',
        read: false,
        exchangeId: exchange.id,
        skillId: skillId,
        skillName: skillName,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    })

    return { exchange, notification }
  } catch (error) {
    console.error('Ошибка предложения обмена:', error)
    throw error
  }
}

// 🔥 2. Получить все уведомления пользователя
export const getUserNotifications = async (userId: string): Promise<Notification[]> => {
  try {
    const response = await fetch(
      `${API_URL}/notifications?userId=${userId}&_sort=createdAt&_order=desc`
    )
    if (!response.ok) throw new Error('Ошибка загрузки уведомлений')
    return response.json()
  } catch (error) {
    console.error('Ошибка загрузки уведомлений:', error)
    throw error
  }
}

// 🔥 3. Получить непрочитанные уведомления
export const getUnreadNotifications = async (userId: string): Promise<Notification[]> => {
  try {
    const response = await fetch(
      `${API_URL}/notifications?userId=${userId}&read=false&_sort=createdAt&_order=desc`
    )
    if (!response.ok) throw new Error('Ошибка загрузки непрочитанных уведомлений')
    return response.json()
  } catch (error) {
    console.error('Ошибка загрузки непрочитанных уведомлений:', error)
    throw error
  }
}

// 🔥 4. Ответить на обмен (принять/отклонить)
export const respondToExchange = async (
  notificationId: string,
  exchangeId: string,
  status: 'accepted' | 'rejected'
): Promise<{ exchange: Exchange; notification: Notification }> => {
  try {
    // 1. Обновляем статус обмена
    const exchangeResponse = await fetch(`${API_URL}/exchanges/${exchangeId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status,
        updatedAt: new Date().toISOString(),
      }),
    })

    if (!exchangeResponse.ok) throw new Error('Ошибка обновления обмена')
    const exchange = await exchangeResponse.json()

    // 2. Обновляем уведомление
    const notificationResponse = await fetch(`${API_URL}/notifications/${notificationId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status,
        read: true,
        updatedAt: new Date().toISOString(),
      }),
    })

    if (!notificationResponse.ok) throw new Error('Ошибка обновления уведомления')
    const notification = await notificationResponse.json()

    // 3. Создаём уведомление для отправителя о результате
    const title = status === 'accepted' ? 'Обмен принят! 🎉' : 'Обмен отклонён'
    const message = status === 'accepted' 
      ? 'Пользователь принял ваше предложение обмена!' 
      : 'Пользователь отклонил ваше предложение обмена'

    await fetch(`${API_URL}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: exchange.senderId,
        fromUserId: exchange.receiverId,
        type: status === 'accepted' ? 'exchange_accepted' : 'exchange_rejected',
        title,
        message,
        details: `Навык: ${exchange.skillName}`,
        read: false,
        exchangeId: exchange.id,
        skillId: exchange.skillId,
        skillName: exchange.skillName,
        status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    })

    return { exchange, notification }
  } catch (error) {
    console.error('Ошибка ответа на обмен:', error)
    throw error
  }
}

// 🔥 5. Получить все обмены пользователя
export const getUserExchanges = async (userId: string): Promise<Exchange[]> => {
  try {
    const response = await fetch(
      `${API_URL}/exchanges?receiverId=${userId}&_sort=createdAt&_order=desc`
    )
    if (!response.ok) throw new Error('Ошибка загрузки обменов')
    return response.json()
  } catch (error) {
    console.error('Ошибка загрузки обменов:', error)
    throw error
  }
}
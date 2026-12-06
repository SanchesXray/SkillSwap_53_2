import type { Notification, NotificationResponse } from '@/shared/types'

const API_URL = 'http://localhost:3001/api';

export const getUserNotifications = async (userId: string): Promise<NotificationResponse> => {
  try {
    const response = await fetch(`${API_URL}/notifications/${userId}`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки уведомлений');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка загрузки уведомлений для ${userId}:`, error);
    throw error;
  }
};

export const getUnreadNotifications = async (userId: string): Promise<NotificationResponse> => {
  try {
    const response = await fetch(`${API_URL}/notifications/unread/${userId}`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки непрочитанных уведомлений');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка загрузки непрочитанных для ${userId}:`, error);
    throw error;
  }
};

export const getUnreadCount = async (userId: string): Promise<{ userId: number; unreadCount: number }> => {
  try {
    const response = await fetch(`${API_URL}/notifications/unread-count/${userId}`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки количества уведомлений');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка загрузки количества для ${userId}:`, error);
    throw error;
  }
};

export const markAsRead = async (notificationId: string): Promise<Notification> => {
  try {
    const response = await fetch(`${API_URL}/notifications/${notificationId}/read`, {
      method: 'PATCH',
    });

    if (!response.ok) {
      throw new Error('Ошибка отметки уведомления');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка отметки уведомления ${notificationId}:`, error);
    throw error;
  }
};

export const markAllAsRead = async (userId: string): Promise<{ message: string; count: number }> => {
  try {
    const response = await fetch(`${API_URL}/notifications/read-all/${userId}`, {
      method: 'PATCH',
    });

    if (!response.ok) {
      throw new Error('Ошибка отметки всех уведомлений');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка отметки всех для ${userId}:`, error);
    throw error;
  }
};

export const createNotification = async (
  userId: string,
  fromUserId: string,
  type: string,
  message: string,
  details?: string,
  skillId?: string,
  skillAuthorId?: string
): Promise<Notification> => {
  try {
    const response = await fetch(`${API_URL}/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userid: userId,
        fromUserId,
        type,
        message,
        details: details || '',
        read: false,
        createdAt: new Date().toISOString(),
        skillId,
        skillAuthorId,
      }),
    });

    if (!response.ok) {
      throw new Error('Ошибка создания уведомления');
    }

    return response.json();
  } catch (error) {
    console.error('Ошибка создания уведомления:', error);
    throw error;
  }
};
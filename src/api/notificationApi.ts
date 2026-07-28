import type { Notification, NotificationResponse } from './userApi.js';

const API_URL = 'http://localhost:3001/api';

export const getUserNotifications = async (userId: number): Promise<NotificationResponse> => {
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

export const getUnreadNotifications = async (userId: number): Promise<NotificationResponse> => {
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

export const getUnreadCount = async (userId: number): Promise<{ userId: number; unreadCount: number }> => {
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

export const markAsRead = async (notificationId: number): Promise<Notification> => {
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

export const markAllAsRead = async (userId: number): Promise<{ message: string; count: number }> => {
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
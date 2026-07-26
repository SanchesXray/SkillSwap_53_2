// src/api/notificationApi.js
const API_URL = 'http://localhost:3001/api';

// 1. Получить все уведомления пользователя
export const getUserNotifications = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/notifications/${userId}`);
    if (!response.ok) throw new Error('Ошибка загрузки уведомлений');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки уведомлений:', error);
    throw error;
  }
};

// 2. Получить только непрочитанные
export const getUnreadNotifications = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/notifications/unread/${userId}`);
    if (!response.ok) throw new Error('Ошибка загрузки непрочитанных уведомлений');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки непрочитанных:', error);
    throw error;
  }
};

// 3. Получить количество непрочитанных
export const getUnreadCount = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/notifications/unread-count/${userId}`);
    if (!response.ok) throw new Error('Ошибка загрузки количества уведомлений');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки количества:', error);
    throw error;
  }
};

// 4. Отметить одно как прочитанное
export const markAsRead = async (notificationId) => {
  try {
    const response = await fetch(`${API_URL}/notifications/${notificationId}/read`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Ошибка отметки уведомления');
    return response.json();
  } catch (error) {
    console.error('Ошибка отметки уведомления:', error);
    throw error;
  }
};

// 5. Отметить все как прочитанные
export const markAllAsRead = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/notifications/read-all/${userId}`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Ошибка отметки всех уведомлений');
    return response.json();
  } catch (error) {
    console.error('Ошибка отметки всех уведомлений:', error);
    throw error;
  }
};
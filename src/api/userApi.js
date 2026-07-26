const API_URL = 'http://localhost:3001/api';

// ========== РЕГИСТРАЦИЯ ==========
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: userData.name,
        login: userData.login,
        password: userData.password,
        location: userData.location || 'Не указан',
        age: userData.age || 'Не указан',
        gender: userData.gender || 'Не указан',
        aboutMe: userData.aboutMe || '',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Ошибка регистрации');
    }

    return data;
  } catch (error) {
    console.error('Ошибка регистрации:', error);
    throw error;
  }
};

// ========== ЛОГИН ==========
export const loginUser = async (login, password) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ login, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Ошибка входа');
    }

    return data;
  } catch (error) {
    console.error('Ошибка входа:', error);
    throw error;
  }
};

// ========== ПОЛУЧИТЬ ВСЕХ ПОЛЬЗОВАТЕЛЕЙ ==========
export const getUsers = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.gender) params.append('gender', filters.gender);
    if (filters.location) params.append('location', filters.location);
    if (filters.canTeach) params.append('canTeach', filters.canTeach);
    if (filters.wantToLearn) params.append('wantToLearn', filters.wantToLearn);
    if (filters.category) params.append('category', filters.category);
    if (filters.q) params.append('q', filters.q);

    const url = `${API_URL}/users${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    
    if (!response.ok) throw new Error('Ошибка загрузки пользователей');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки пользователей:', error);
    throw error;
  }
};

// ========== ПОЛУЧИТЬ ПОЛЬЗОВАТЕЛЯ ПО ID ==========
export const getUserById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`);
    if (!response.ok) throw new Error('Пользователь не найден');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки пользователя:', error);
    throw error;
  }
};

// ========== ОБНОВИТЬ ПРОФИЛЬ ==========
export const updateUser = async (id, userData) => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Ошибка обновления профиля');
    return response.json();
  } catch (error) {
    console.error('Ошибка обновления профиля:', error);
    throw error;
  }
};

// ========== ПОЛУЧИТЬ КАТЕГОРИИ ==========
export const getCategories = async () => {
  try {
    const response = await fetch(`${API_URL}/categories`);
    if (!response.ok) throw new Error('Ошибка загрузки категорий');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки категорий:', error);
    throw error;
  }
};

// ========== ПОЛУЧИТЬ ФИЛЬТРЫ ==========
export const getFilters = async () => {
  try {
    const response = await fetch(`${API_URL}/filters`);
    if (!response.ok) throw new Error('Ошибка загрузки фильтров');
    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки фильтров:', error);
    throw error;
  }
};
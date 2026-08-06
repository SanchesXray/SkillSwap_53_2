import type {
  SafeUser,
  RegisterData,
  UserFilters,
  Category,
  User,
  City,
} from '@/shared/types'
import { calculateAge } from '@/utils/dateUtils';

const API_URL = 'http://localhost:3001/api';

// ─── Временная функция (пока нет авторизации) ──────────────
export const getCurrentUserId = (): string => {
  return '1'; // TODO: заменить на реального пользователя после авторизации
  /* const getCurrentUserId = (): string => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return user?.id || ''; */

};

// ============================================================
// API-ЗАПРОСЫ
// ============================================================

export const registerUser = async (userData: RegisterData): Promise<SafeUser> => {
  try {
    if (!userData.name || !userData.email || !userData.password) {
      throw new Error('Имя, email и пароль обязательны');
    }

    const age = calculateAge(userData.birthDate);
    const payload = {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      location: userData.city,
      age: age,
      gender: userData.gender,
      
      wantToLearn: {
        category: userData.wantToLearnCategory,
        subcategory: userData.wantToLearnSubcategory,
        name: userData.wantToLearnSkill,
      },
      
      canTeach: {
        category: userData.canTeachCategory,
        subcategory: userData.canTeachSubcategory,
        name: userData.canTeachSkill,
        description: userData.canTeachDescription,
        image: userData.canTeachImage,
      },
    };

    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Ошибка регистрации');
    }

    return data as SafeUser;
  } catch (error) {
    console.error('Ошибка регистрации:', error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string): Promise<SafeUser> => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Ошибка входа');
    }

    return data as SafeUser;
  } catch (error) {
    console.error('Ошибка входа:', error);
    throw error;
  }
};

export const getUsers = async (filters: UserFilters = {}): Promise<SafeUser[]> => {
  try {
    const params = new URLSearchParams();
    if (filters.gender) params.append('gender', filters.gender);
    if (filters.location) params.append('location', filters.location);
    if (filters.canTeach) params.append('canTeach', filters.canTeach);
    if (filters.wantToLearn) params.append('wantToLearn', filters.wantToLearn);
    if (filters.category) params.append('category', filters.category);
    if (filters.q) params.append('q', filters.q);

    // Добавляем текущего пользователя
    params.append('currentUserId', getCurrentUserId());

    const url = `${API_URL}/users${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Ошибка загрузки пользователей');
    }

    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки пользователей:', error);
    throw error;
  }
};

export const getUserById = async (id: string): Promise<SafeUser> => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`);

    if (!response.ok) {
      throw new Error('Пользователь не найден');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка загрузки пользователя ${id}:`, error);
    throw error;
  }
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<SafeUser> => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      throw new Error('Ошибка обновления профиля');
    }

    return response.json();
  } catch (error) {
    console.error(`Ошибка обновления пользователя ${id}:`, error);
    throw error;
  }
};

export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки категорий');
    }

    const categories = await response.json() as Category[];

    return categories.map((category) => ({
      ...category,
      id: String(category.id),
      subcategories: category.subcategories.map((subcategory) => ({
        ...subcategory,
        id: String(subcategory.id),
        categoryId: subcategory.categoryId ?? String(category.id),
      })),
    }));
  } catch (error) {
    console.error('Ошибка загрузки категорий:', error);
    throw error;
  }
};

export const getSubcategories = async (categoryTitle: string): Promise<{ id: string; name: string }[]> => {
  try {
    const categories = await getCategories();
    const category = categories.find(c => c.title === categoryTitle);
    return category ? category.subcategories : [];
  } catch (error) {
    console.error(`Ошибка загрузки подкатегорий для ${categoryTitle}:`, error);
    throw error;
  }
};

export const getFilters = async (): Promise<UserFilters> => {
  try {
    const response = await fetch(`${API_URL}/filters`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки фильтров');
    }

    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки фильтров:', error);
    throw error;
  }
};

// ============================================================
// LIKES
// ============================================================

export const toggleLike = async (userId: string, isLiked: boolean): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}/like`, {
      method: isLiked ? 'POST' : 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        currentUserId: getCurrentUserId()
      }),
    });

    if (!response.ok) {
      throw new Error('Ошибка обновления лайка');
    }
  } catch (error) {
    console.error('Ошибка лайка:', error);
    throw error;
  }
};

// ============================================================
// CITIES
// ============================================================

export const getCities = async (): Promise<City[]> => {
  try {
    const response = await fetch(`${API_URL}/cities`);

    if (!response.ok) {
      throw new Error('Ошибка загрузки городов');
    }

    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки городов:', error);
    throw error;
  }
};

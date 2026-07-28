const API_URL = 'http://localhost:3001/api';

// ============================================================
// 1. ТИПЫ
// ============================================================

export type Skill = {
  id: number;
  name: string;
  category: string;
};

export type User = {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
  gender: 'Мужской' | 'Женский';
  skillCanTeach: Skill | null;
  images: string[];
  subcategoriesWantToLearn: Skill[];
  likeCount: number;
  dateRegistration: string;
  aboutMe: string;
  favouriteSkills: Skill[];
  email: string;
  password: string;
};

export type SafeUser = Omit<User, 'password'>;

export type RegisterData = {
  name: string;
  email: string;
  password: string;
  location?: string;
  age?: string;
  gender?: 'Мужской' | 'Женский';
  aboutMe?: string;
};

export type UserFilters = {
  gender?: 'Мужской' | 'Женский';
  location?: string;
  canTeach?: string;
  wantToLearn?: string;
  category?: string;
  q?: string;
};

export type Category = {
  title: string;
  icon: string;
  href: string;
  subcategories: {
    id: number;
    name: string;
  }[];
};

export type FilterOption = {
  skills: {
    all: string[];
    canTeach: string[];
    wantToLearn: string[];
  };
  cities: string[];
  genders: ('Мужской' | 'Женский')[];
};

export type Notification = {
  id: number;
  userId: number;
  fromUserId: number;
  type: 'offer' | 'accept' | 'reject' | 'complete' | 'message';
  message: string;
  details: string;
  read: boolean;
  createdAt: string;
  fromUser?: {
    id: number;
    name: string;
    avatarUrl: string;
  };
};

export type NotificationResponse = {
  items: Notification[];
  total: number;
  unreadCount: number;
};


// ============================================================
// 2. API-ЗАПРОСЫ
// ============================================================

export const registerUser = async (userData: RegisterData): Promise<SafeUser> => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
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

export const getUserById = async (id: number): Promise<SafeUser> => {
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

export const updateUser = async (id: number, updates: Partial<User>): Promise<SafeUser> => {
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

    return response.json();
  } catch (error) {
    console.error('Ошибка загрузки категорий:', error);
    throw error;
  }
};

export const getSubcategories = async (categoryTitle: string): Promise<{ id: number; name: string }[]> => {
  try {
    const categories = await getCategories();
    const category = categories.find(c => c.title === categoryTitle);
    return category ? category.subcategories : [];
  } catch (error) {
    console.error(`Ошибка загрузки подкатегорий для ${categoryTitle}:`, error);
    throw error;
  }
};

export const getFilters = async (): Promise<FilterOption> => {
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
import type {
  SafeUser,
  RegisterPayload,
  UserFilters,
  Category,
  User,
  City,
  Skill,
} from '@/shared/types'
import { getAuthUser } from '@/features/auth/model/authUtils';
import { CatalogUser } from '@/components/CatalogSection';
import { getDb, saveUser, delay } from '@/api/mock/mockDb';
import { getRegistrationTime } from '@/utils/dateUtils';

export const getCurrentUserId = (): string => {
  return getAuthUser()?.id ?? 'empty'; //в будущем для надежности '1' поменять на '', чтобы везде, где вызывается getCurrentUserId(), случйно не отобразились данные юзера с id:1
};

// ============================================================
// ВСПОМОГАТЕЛЬНОЕ
// ============================================================

const stripPassword = (user: User): SafeUser => {
  const clone = { ...user } as Partial<User>;
  delete clone.password;
  return clone as SafeUser;
};

// Копия buildSkill из server/server.js — резолвит имена категорий/подкатегорий
const buildSkill = (
  categories: Category[],
  categoryId: string | null,
  subcategoryId: string | null,
  extra: Partial<Skill> = {},
): Skill | null => {
  const category = categories.find((c) => String(c.id) === String(categoryId));
  const subcategory = category?.subcategories.find(
    (s) => String(s.id) === String(subcategoryId),
  );

  if (!subcategory || !category) return null;

  return {
    id: String(subcategory.id),
    name: extra.name || subcategory.name,
    category: category.title,
    description: extra.description || '',
    type: extra.type || 'learn',
    color: category.color || '',
    tags: [],
    images: [],
    imageUrl: null,
    authorId: extra.authorId || '',
    createdAt: new Date().toISOString(),
  };
};

// ============================================================
// API-ЗАПРОСЫ (эмулируются в браузере, без сервера)
// ============================================================

export const registerUser = async (payload: RegisterPayload): Promise<SafeUser> => {
  await delay(300);

  if (!payload.name || !payload.email || !payload.password) {
    throw new Error('Имя, email и пароль обязательны');
  }

  const db = await getDb();
  const normalizedEmail = String(payload.email).trim().toLowerCase();

  const existing = db.users.find(
    (u) => u.email?.trim().toLowerCase() === normalizedEmail,
  );
  if (existing) {
    throw new Error('Пользователь с таким email уже существует');
  }

  const id = String(Date.now());

  const teachSkill = payload.skillCanTeach
    ? buildSkill(db.categories, payload.skillCanTeach.categoryId, payload.skillCanTeach.subcategoryId, {
        name: payload.skillCanTeach.name,
        description: payload.skillCanTeach.description,
        type: 'teach',
        authorId: id,
      })
    : null;

  const learnSkill = payload.wantToLearn
    ? buildSkill(db.categories, payload.wantToLearn.categoryId, payload.wantToLearn.subcategoryId)
    : null;

  const newUser: User = {
    id,
    name: payload.name || 'Новый пользователь',
    email: normalizedEmail,
    password: payload.password,
    avatarUrl: payload.avatarUrl || `https://i.pravatar.cc/200?img=${Math.floor(Math.random() * 70)}`,
    location: payload.location || 'Не указан',
    age: payload.age || 'Не указан',
    birthDate: payload.birthDate || '',
    gender: (payload.gender || 'Не указан') as User['gender'],
    skillCanTeach: teachSkill,
    images: Array.isArray(payload.images) ? payload.images : [],
    subcategoriesWantToLearn: learnSkill ? [learnSkill] : [],
    likeCount: 0,
    likedBy: [],
    dateRegistration: new Date().toISOString(),
    aboutMe: payload.aboutMe || '',
    favouriteSkills: [],
  };

  await saveUser(newUser);

  return stripPassword(newUser);
};

export const loginUser = async (email: string, password: string): Promise<SafeUser> => {
  await delay(300);

  const db = await getDb();
  const normalizedEmail = String(email).trim().toLowerCase();

  const user = db.users.find(
    (u) => u.email?.trim().toLowerCase() === normalizedEmail && u.password === password,
  );

  if (!user) {
    throw new Error('Неверный email или пароль');
  }

  return stripPassword(user);
};

export const getUsers = async (filters: UserFilters = {}): Promise<CatalogUser[]> => {
  await delay();

  const db = await getDb();
  const currentUserId = getCurrentUserId();

  let users = db.users;

  if (filters.gender) {
    users = users.filter((u) => u.gender === filters.gender);
  }
  if (filters.location) {
    users = users.filter((u) =>
      (u.location ?? '').toLowerCase().includes(filters.location!.toLowerCase()),
    );
  }
  if (filters.q) {
    const q = filters.q.toLowerCase();
    users = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        ((u as { login?: string }).login?.toLowerCase().includes(q) ?? false) ||
        u.email.toLowerCase().includes(q),
    );
  }
  if (filters.canTeach) {
    users = users.filter(
      (u) => u.skillCanTeach?.name.toLowerCase() === filters.canTeach!.toLowerCase(),
    );
  }
  if (filters.wantToLearn) {
    users = users.filter((u) =>
      u.subcategoriesWantToLearn.some(
        (s) => s.name.toLowerCase() === filters.wantToLearn!.toLowerCase(),
      ),
    );
  }
  if (filters.category) {
    users = users.filter((u) => {
      const teachCat = u.skillCanTeach?.category === filters.category;
      const learnCat = u.subcategoriesWantToLearn.some((s) => s.category === filters.category);
      const favCat = u.favouriteSkills.some((s) => s.category === filters.category);
      return teachCat || learnCat || favCat;
    });
  }

  return users.map((user) => ({
    ...stripPassword(user),
    isLiked: user.likedBy?.includes(currentUserId) || false,
    canTeach: user.skillCanTeach,
    wantsToLearn: user.subcategoriesWantToLearn,
    location: user.location || '',
  })) as unknown as CatalogUser[];
};

export const getNewestUsers = async (count: number): Promise<SafeUser[]> => {
  await delay();

  const db = await getDb();
  const currentUserId = getCurrentUserId();

  const users = [...db.users].sort(
    (curr, next) =>
      getRegistrationTime(next.dateRegistration) - getRegistrationTime(curr.dateRegistration),
  );

  return users.slice(0, count).map((user) => ({
    ...stripPassword(user),
    isLiked: user.likedBy?.includes(currentUserId) || false,
  }));
};

export const getUserById = async (id: string): Promise<SafeUser> => {
  await delay();

  const db = await getDb();
  const user = db.users.find((u) => u.id === id);

  if (!user) {
    throw new Error('Пользователь не найден');
  }

  return stripPassword(user);
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<SafeUser> => {
  await delay(300);

  const db = await getDb();
  const current = db.users.find((u) => u.id === id);

  if (!current) {
    throw new Error('Пользователь не найден');
  }

  const updatedUser: User = { ...current, ...updates, id };
  await saveUser(updatedUser);

  return stripPassword(updatedUser);
};

export const getCategories = async (): Promise<Category[]> => {
  await delay();

  const db = await getDb();

  return (db.categories || []).map((category) => ({
    ...category,
    id: String(category.id),
    subcategories: (category.subcategories ?? []).map((subcategory) => ({
      ...subcategory,
      id: String(subcategory.id),
      categoryId: subcategory.categoryId ?? String(category.id),
    })),
  }));
};

export const getSubcategories = async (
  categoryTitle: string,
): Promise<{ id: string; name: string }[]> => {
  await delay();

  const categories = await getCategories();
  const category = categories.find((c) => c.title === categoryTitle);
  return category ? category.subcategories : [];
};

export const getFilters = async (): Promise<UserFilters> => {
  await delay();

  const db = await getDb();

  const allSkillsSet = new Set<string>();
  const canTeachSet = new Set<string>();
  const wantToLearnSet = new Set<string>();
  const citiesSet = new Set<string>();

  db.users.forEach((user) => {
    if (user.skillCanTeach) {
      canTeachSet.add(user.skillCanTeach.name);
      allSkillsSet.add(user.skillCanTeach.name);
    }
    user.subcategoriesWantToLearn.forEach((skill) => {
      wantToLearnSet.add(skill.name);
      allSkillsSet.add(skill.name);
    });
    if (user.location) {
      const city = user.location.split(',')[0].trim();
      citiesSet.add(city);
    }
  });

  return {
    skills: {
      all: Array.from(allSkillsSet).sort(),
      canTeach: Array.from(canTeachSet).sort(),
      wantToLearn: Array.from(wantToLearnSet).sort(),
    },
    cities: Array.from(citiesSet).sort(),
    genders: ['Мужской', 'Женский'],
  } as unknown as UserFilters;
};

// ============================================================
// LIKES
// ============================================================

export const toggleLike = async (userId: string, isLiked: boolean): Promise<void> => {
  await delay(200);

  const db = await getDb();
  const user = db.users.find((u) => u.id === userId);

  if (!user) {
    throw new Error('Пользователь не найден');
  }

  const currentUserId = getCurrentUserId();
  const likedBy = user.likedBy ?? [];

  if (isLiked) {
    await saveUser({
      ...user,
      likeCount: (user.likeCount || 0) + 1,
      likedBy: likedBy.includes(currentUserId) ? likedBy : [...likedBy, currentUserId],
    });
  } else {
    await saveUser({
      ...user,
      likeCount: Math.max(0, (user.likeCount || 0) - 1),
      likedBy: likedBy.filter((id) => id !== currentUserId),
    });
  }
};

// ============================================================
// CITIES
// ============================================================

export const getCities = async (): Promise<City[]> => {
  await delay();

  const db = await getDb();
  return db.cities || [];
};

// ─── Skill ───────────────────────────────────────────────
export type SkillType = 'teach' | 'learn';

export interface Skill {
  id: string;
  name: string;
  description: string;
  type: SkillType;
  category: string;
  tags: string[];
  color?: string;
  images: string[];
  imageUrl: string | null;
  authorId: string;
  createdAt: string;
}

// ─── Category ────────────────────────────────────────────

export interface Subcategory {
  id: string
  name: string
  categoryId: string
}

// ─── User ────────────────────────────────────────────────
export interface User {
  id: string;
  avatarUrl: string;
  name: string;
  location?: string;
  age: string;
  gender: 'Мужской' | 'Женский';
  skillCanTeach: Skill | null;
  images: string[];
  subcategoriesWantToLearn: Skill[];
  likeCount: number;
  likedBy: string[]; 
  dateRegistration: string;
  aboutMe: string;
  favouriteSkills: Skill[];
  email: string;
  password: string;
  birthDate: string;
  exchanges?: Exchange[];
}

// ─── Safe User (пользователь без пароля) ─────────────────────────────────────────────
export type SafeUser = Omit<User, 'password'> & {
  isLiked?: boolean;
};


// ─── User Card ───────────────────────────────────────────
export type UserCardUser = Pick<
  User,
  | 'id'
  | 'avatarUrl'
  | 'name'
  | 'location'
  | 'age'
  | 'gender'
  | 'likeCount'
  | 'aboutMe'
  | 'email'
> & {
  skillCanTeach: Skill | null;
  subcategoriesWantToLearn: Skill[];
  favouriteSkills: Skill[];
  isLiked?: boolean;
  dateRegistration?: string;
};

// ─── User Card Props ──────────────────────────────────────
export interface UserCardProps {
  user: UserCardUser;
  onLearnMore?: (skillId: string, authorId: string) => void
  onClick?: (userId: string) => void;
  onLike?: (userId: string, isLiked: boolean) => Promise<void>;
  className?: string;
}

// ─── Auth ────────────────────────────────────────────────
export interface LoginData {
  email: string;
  password: string;
}

// ─── Register: тело запроса POST /api/register ─────────────
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  location: string;
  age: string;
  birthDate: string | null;
  gender: string;
  aboutMe: string;
  avatarUrl: string | null;
  images: string[];
  skillCanTeach: {
    name: string;
    description: string;
    categoryId: string | null;
    subcategoryId: string | null;
  } | null;
  /** Что пользователь хочет изучать — сервер сам резолвит имена по id */
  wantToLearn: {
    categoryId: string | null;
    subcategoryId: string | null;
  } | null;
}

// ─── Register (форма) ──────────────────────────────────────
export interface RegisterData {
  name: string;
  birthDate: string;
  gender: 'Мужской' | 'Женский';
  city: string;
  email: string;
  password: string;
  wantToLearnCategory: string;
  wantToLearnSubcategory: string;
  wantToLearnSkill: string;
  canTeachCategory: string;
  canTeachSubcategory: string;
  canTeachSkill: string;
  canTeachDescription: string;
  canTeachImage: File | string | null;
}

// ─── AuthUser ────────────────────────────────────────────
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  token: string;
}

// ─── City (GET /api/cities) ──────────────────────────────
export interface City {
  id: string
  name: string
}

// --- Категории с подкатегориями ------------------------
export interface Category {
  id: string
  title: string
  icon: string
  color: string
  href: string
  subcategories: Subcategory[]
}


// ─── User filters ──────────────────────────────────────────
export interface UserFilters {
  gender?: string
  location?: string
  canTeach?: string
  wantToLearn?: string
  category?: string
  q?: string
}

// ─── Notifications ───────────────────────────────────────
export interface Notification {
  id: string;
  userid: string;
  fromUserId: string;
  type: 'offer' | 'accept' | 'reject' | 'complete' | 'message';
  title?: string;
  message: string;
  details?: string;
  read: boolean;
  exchangeId?: string;
  skillId?: string;
  skillAuthorId?: string;
  skillName?: string;
  status?: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
}

export interface Exchange {
  id: string
  skillId: string                    // ID навыка, который предлагают
  skillName: string                  // Название навыка
  senderId: string                   // Кто предлагает (текущий пользователь)
  receiverId: string                 // Кому предлагают
  message?: string                   // Сообщение к обмену
  status: RequestStatus             // Статус обмена
  createdAt: string
}

export interface NotificationResponse {
  items: Notification[]
  total: number
  unreadCount: number
}

// ─── Swap request ────────────────────────────────────────
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'completed'

export interface SwapRequest {
  id: string
  fromUserId: string
  toUserId: string
  status: RequestStatus
  createdAt: string
}

export type RoleOption = 'all' | 'learn' | 'teach'
export type GenderOption = 'any' | 'male' | 'female'

export type Filters = {
  role: RoleOption,
  gender: GenderOption,
  categories: string[],
  cities: string[],
  /** Поисковый запрос по названию навыка (из строки поиска в шапке) */
  query: string
}

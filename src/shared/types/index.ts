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
  imageUrl: string | null;
  authorId: string;
  createdAt: string;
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
}

// ─── Safe User (пользователь без пароля) ─────────────────────────────────────────────
export type SafeUser = Omit<User, 'password'> & {
  isLiked?: boolean;        // 👈 добавляем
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
};

// ─── User Card Props ──────────────────────────────────────
export interface UserCardProps {
  user: UserCardUser;
  onLearnMore?: (userId: string) => void;
  onClick?: (userId: string) => void;
  onLike?: (userId: string, isLiked: boolean) => Promise<void>;
  className?: string;
}

// ─── Auth ────────────────────────────────────────────────
export interface LoginData {
  email: string;
  password: string;
}

// ─── Register ──────────────────────────────────────────────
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

// ─── SubCategory ────────────────────────────────────────────
export interface SubCategory {
  id: string;
  name: string;
}

// ─── Category ────────────────────────────────────────────
export interface Category {
  id: string;
  title: string;
  icon: string;
  color: string;
  href: string;
  subcategories: SubCategory[];
}

// ─── Swap Request ────────────────────────────────────────
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'inProgress' | 'done';

export interface SwapRequest {
  id: string;
  skillId: string;
  fromUserId: string;
  toUserId: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

// ─── Notification ────────────────────────────────────────
export type NotificationType = 'offer' | 'accept' | 'reject' | 'complete' | 'message';

export interface Notification {
  id: string;
  userid: string;
  fromUserId: string;
  type: NotificationType;
  message: string;
  details: string;
  read: boolean;
  createdAt: string;
  fromUser?: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
}

// ─── NotificationResponse ───────────────────────────────
export interface NotificationResponse {
  items: Notification[];
  total: number;
  unreadCount: number;
}

// ─── Filters ─────────────────────────────────────────────
export interface UserFilters {
  gender?: 'Мужской' | 'Женский';
  location?: string;
  canTeach?: string;
  wantToLearn?: string;
  category?: string;
  q?: string;
}

// ─── City ─────────────────────────────────────────────
export interface City {
  id: string;
  name: string;
}


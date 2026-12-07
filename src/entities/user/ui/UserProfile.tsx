import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { clearAuthUser } from '@/features/auth/model/authUtils';
import { ROUTES } from '@/shared/lib/constants';

type UserData = {
  name: string;
  avatarUrl?: string;
};

type UserProfileProps = {
  onLogout?: () => void;
};

export const UserProfile = ({ onLogout }: UserProfileProps) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserFromDB = async () => {
      const storedUser = localStorage.getItem('skillswap_auth_user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser({ name: parsedUser.name });

          const response = await fetch(`http://localhost:3001/api/users/${parsedUser.id}`);

          if (response.ok) {
            const fullUserData = await response.json();

            setUser({
              name: fullUserData.name || parsedUser.name,
              avatarUrl: fullUserData.avatarUrl
            });
          } else {
            console.error("Ошибка от сервера. Статус:", response.status);
          }
        } catch (error) {
          console.error('Ошибка сети', error);
        }
      }
    };

    fetchUserFromDB();
  }, []);

  if (!user) {
    return null;
  }

  let avatarSrc = '';
  if (user.avatarUrl) {
    const cleanUrl = user.avatarUrl.replace(/&quot;/g, '').replace(/"/g, '');

    if (cleanUrl.startsWith('http') || cleanUrl.startsWith('data:image')) {
      avatarSrc = cleanUrl;
    } else {
      avatarSrc = `data:image/jpeg;base64,${cleanUrl}`;
    }
  }

  const handleLogout = () => {
    clearAuthUser();
    setIsMenuOpen(false);
    onLogout?.();
    navigate(ROUTES.HOME);
  };

  return (
    <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <PopoverTrigger
        type="button"
        className="flex cursor-pointer items-center gap-[8px] outline-none"
        aria-label="Меню профиля"
      >
        <span className="whitespace-nowrap font-['Roboto'] text-[16px] leading-[24px] font-normal tracking-[0.02em] text-[#253017]">
          {user.name}
        </span>
        {avatarSrc && (
          <img
            src={avatarSrc}
            alt={user.name}
            className="h-[48px] w-[48px] shrink-0 rounded-full object-cover"
          />
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={12}
        className="w-[280px] rounded-2xl border-none p-space-sm shadow-lg"
      >
        <Link
          to={ROUTES.PROFILE}
          onClick={() => setIsMenuOpen(false)}
          className="flex h-12 items-center rounded-lg px-space-md font-medium text-popover-foreground transition-colors hover:bg-secondary"
        >
          Личный кабинет
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex h-12 w-full items-center justify-between gap-space-sm rounded-lg px-space-md font-medium text-popover-foreground transition-colors hover:bg-secondary"
        >
          Выйти из аккаунта
          <img src={`${import.meta.env.BASE_URL}assets/icons/logout-icon.svg`}alt="" className="h-6 w-6 shrink-0" />
        </button>
      </PopoverContent>
    </Popover>
  );
};

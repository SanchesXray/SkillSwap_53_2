import { useEffect, useState } from 'react';

type UserData = {
  name: string;
  avatarUrl: string;
};

export const UserProfile = () => {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Ошибка при чтении данных пользователя', error);
      }
    }
  }, []);

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center gap-[8px] cursor-pointer">
      <span className="font-['Roboto'] text-[16px] leading-[24px] font-normal text-[#253017] tracking-[0.02em]">
        {user.name}
      </span>
      <img
        src={user.avatarUrl}
        alt={user.name}
        className="w-[48px] h-[48px] rounded-full object-cover"
      />
    </div>
  );
};

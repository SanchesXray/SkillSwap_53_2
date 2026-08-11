import { useEffect, useState } from 'react';

type UserData = {
  name: string;
  avatarUrl?: string;
};

export const UserProfile = () => {
  const [user, setUser] = useState<UserData | null>(null);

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

  return (
    <div className="flex items-center gap-[8px] cursor-pointer">
      <span className="font-['Roboto'] text-[16px] leading-[24px] font-normal text-[#253017] tracking-[0.02em] whitespace-nowrap">
        {user.name}
      </span>
      {avatarSrc && (
        <img
          src={avatarSrc}
          alt={user.name}
          className="w-[48px] h-[48px] rounded-full object-cover shrink-0"
        />
      )}
    </div>
  );
};

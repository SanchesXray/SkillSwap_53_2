import { useState } from "react";

import { HeaderNav } from "@/components/header-nav";
import { NotificationsModal } from "@/components/notifications";
import notificationIcon from "@/shared/assets/icons/notification-icon.svg";
import darkThemeIcon from "@/shared/assets/icons/dark-theme-icon.svg";
import searchIcon from "@/shared/assets/icons/search-icon.svg";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Logo } from "@/shared/ui/logo";

export function Header() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <div className="flex items-center justify-evenly gap-10 p-8 align-middle">
      <Logo />

      <HeaderNav className="flex-col" />

      <div className="relative h-[48px] w-full min-w-[400px]">
        <img
          src={searchIcon}
          className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4"
          draggable="false"
          alt="Поиск"
        />

        <Input
          placeholder="Искать навык"
          type="search"
          className="h-full pl-9"
        />
      </div>

      <Button
        variant="outline"
        className="h-[48px] w-[48px] p-0"
        onClick={() => setIsNotificationsOpen(true)}
      >
        <img src={notificationIcon} alt="Уведомления" />
      </Button>

      <Button variant="link" className="h-[48px]">
        <img src={darkThemeIcon} alt="Переключить тему" />
      </Button>

      <div className="flex gap-2">
        <Button variant="outline" className="h-[48px] p-5">
          Войти
        </Button>

        <Button variant="default" className="h-[48px] p-5">
          Зарегистрироваться
        </Button>
      </div>

      {isNotificationsOpen && (
        <NotificationsModal
          onClose={() => setIsNotificationsOpen(false)}
        />
      )}
    </div>
  );
}
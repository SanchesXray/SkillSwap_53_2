import { useEffect, useRef, useState } from 'react'
import { ROUTES } from '@/shared/lib/constants'
import { useNavigate } from 'react-router-dom'
import { HeaderNav } from '@/components/HeaderNav'
import { NotificationsModal } from '@/components/Notifications'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Logo } from '@/shared/ui/logo'
import { SearchDropdown } from '../SearchDropdown/SearchDropdown'
import { useSearch } from '@/shared/hooks/useSearch'
import {UserProfile} from '@/entities/user/ui/UserProfile';

export function Header() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef<HTMLDivElement>(null)
  const [isAuth, setIsAuth] = useState(() =>
    Boolean(localStorage.getItem('skillswap_auth_user')),
  );

  const { searchQuery, setSearchQuery, suggestions } = useSearch()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    setIsSearchOpen(!!value.trim())
  }

  const handleSelectSuggestion = (skill: string) => {
    setIsSearchOpen(false)
    setSearchQuery('')
    console.log(`Выбран навык: ${skill}`)
    // TODO: перейти на страницу с результатами поиска
    // navigate(`/search?skill=${encodeURIComponent(skill)}`)
  }

  return (
    <div className="flex items-center justify-evenly gap-10 p-8 px-[36px] align-middle">
      <Logo />

      <HeaderNav className="flex-col" />

      <div className="relative h-[48px] w-full min-w-[400px]" ref={searchRef}>
        <img
          src="/assets/search-icon.svg"
          className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4"
          draggable="false"
          alt="Поиск"
        />

        <Input
          placeholder="Искать навык"
          type="search"
          className="h-full pl-9"
          value={searchQuery}
          onChange={handleSearchChange}
          onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
        />

        {isSearchOpen && (
          <SearchDropdown
            suggestions={suggestions}
            query={searchQuery}
            onSelect={handleSelectSuggestion}
            onClose={() => setIsSearchOpen(false)}
          />
        )}
      </div>

      <Button
        variant="outline"
        className="h-[48px] w-[48px] p-0"
        onClick={() => setIsNotificationsOpen(true)}
        aria-label="Уведомления"
      >
        <img src="/assets/notification-icon.svg" alt="" />
      </Button>

      <Button
        variant="outline"
        className="h-[48px] w-[48px] p-0"
        onClick={() => navigate(ROUTES.FAVORITES)}
        aria-label="Избранное"
      >
        <img src="/assets/heart-icon.svg" alt="" className="h-5 w-5" />
      </Button>

      <Button variant="link" className="h-[48px]" aria-label="Переключить тему">
        <img src="/assets/dark-theme-icon.svg" alt="" />
      </Button>

      {isAuth ? (
        <UserProfile onLogout={() => setIsAuth(false)} />
      ) : (
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="h-[48px] p-5"
            onClick={() => navigate(ROUTES.REGISTER)}
          >
            Войти
          </Button>

          <Button
            variant="default"
            className="h-[48px] p-5"
            onClick={() => navigate(ROUTES.REGISTER)}
          >
            Зарегистрироваться
          </Button>
        </div>
      )}

      {isNotificationsOpen && <NotificationsModal onClose={() => setIsNotificationsOpen(false)} />}
    </div>
  )
}

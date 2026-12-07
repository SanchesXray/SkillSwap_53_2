import { useEffect, useRef, useState } from 'react'
import { ROUTES } from '@/shared/lib/constants'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { HeaderNav } from '@/components/HeaderNav'
import { NotificationsModal } from '@/components/Notifications'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Logo } from '@/shared/ui/logo'
import { SearchDropdown } from '../SearchDropdown/SearchDropdown'
import { useSearch } from '@/shared/hooks/useSearch'
import { UserProfile } from '@/entities/user/ui/UserProfile'

export function Header() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef<HTMLFormElement>(null)
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const isCatalogPage = location.pathname === ROUTES.HOME
  const queryFromUrl = isCatalogPage ? searchParams.get('query') || '' : ''
  const [isAuth, setIsAuth] = useState(() => Boolean(localStorage.getItem('skillswap_auth_user')))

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

  useEffect(() => {
    setSearchQuery(queryFromUrl)
  }, [queryFromUrl, setSearchQuery])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    setIsSearchOpen(!!value.trim())
  }

  /**
   * применяет поиск по названию навыка: открывает каталог с запросом в URL
   * (уже выбранные в каталоге фильтры сохраняются)
   * @param skill - название навыка (пустая строка сбрасывает поиск)
   */
  const applySearch = (skill: string) => {
    const query = skill.trim()
    setIsSearchOpen(false)
    setSearchQuery(query)

    const params = new URLSearchParams(isCatalogPage ? searchParams : undefined)
    if (query) {
      params.set('query', query)
    } else {
      params.delete('query')
    }

    const search = params.toString()
    navigate(search ? `${ROUTES.HOME}?${search}` : ROUTES.HOME)
  }

  const handleSelectSuggestion = (skill: string) => {
    applySearch(skill)
  }

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    applySearch(searchQuery)
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      applySearch(searchQuery)
    }
    if (e.key === 'Escape') {
      setIsSearchOpen(false)
    }
  }

  return (
    <div className="flex items-center justify-evenly gap-10 p-8 px-[36px] align-middle">
      <Logo />

      <HeaderNav className="flex-col" />

      <form
        role="search"
        className="relative h-[48px] w-full min-w-[400px]"
        ref={searchRef}
        onSubmit={handleSearchSubmit}
      >
        <button
          type="submit"
          className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4"
          aria-label="Найти навык"
        >
          <img src={`${import.meta.env.BASE_URL}assets/search-icon.svg`}className="h-4 w-4" draggable="false" alt="" />
        </button>

        <Input
          placeholder="Искать навык"
          type="search"
          aria-label="Искать навык"
          className="h-full pl-9"
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={handleSearchKeyDown}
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
      </form>

      <Button
        variant="outline"
        className="h-[48px] w-[48px] p-0"
        onClick={() => setIsNotificationsOpen(true)}
        aria-label="Уведомления"
      >
        <img src={`${import.meta.env.BASE_URL}assets/notification-icon.svg`}alt="" />
      </Button>

      <Button
        variant="outline"
        className="h-[48px] w-[48px] p-0"
        onClick={() => navigate(ROUTES.FAVORITES)}
        aria-label="Избранное"
      >
        <img src={`${import.meta.env.BASE_URL}assets/heart-icon.svg`}alt="" className="h-5 w-5" />
      </Button>

      <Button variant="link" className="h-[48px]" aria-label="Переключить тему">
        <img src={`${import.meta.env.BASE_URL}assets/dark-theme-icon.svg`}alt="" />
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

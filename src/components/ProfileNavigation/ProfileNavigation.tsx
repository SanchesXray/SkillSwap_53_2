import { ROUTES } from '@/shared/lib/constants'
import { Link, NavLink } from 'react-router-dom'

export function ProfileNavigation() {
  return (
    <aside className="w-80 bg-white p-10 rounded-xl">
      <nav className="space-y-2">
        <Link
          to="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <img src={`${import.meta.env.BASE_URL}assets/profile/request.svg`}className="h-6 w-6" alt="Заявки" />
          <span>Заявки</span>
        </Link>

        <Link
          to="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <img src={`${import.meta.env.BASE_URL}assets/profile/message-text.svg`}className="h-6 w-6" alt="Мои обмены" />
          <span>Мои обмены</span>
        </Link>

        <NavLink
          to={ROUTES.FAVORITES}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-[var(--sidebar-accent)]' : 'hover:bg-gray-100'}`
          }
        >
          <img src={`${import.meta.env.BASE_URL}assets/profile/like.svg`}className="h-6 w-6" alt="Избранное" />
          <span>Избранное</span>
        </NavLink>

        <Link
          to="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <img src={`${import.meta.env.BASE_URL}assets/profile/idea.svg`}className="h-6 w-6" alt="Мои навыки" />
          <span>Мои навыки</span>
        </Link>

        <NavLink
          to={ROUTES.PROFILE}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-[var(--sidebar-accent)]' : 'hover:bg-gray-100'}`
          }
        >
          <img src={`${import.meta.env.BASE_URL}assets/profile/user.svg`}className="h-6 w-6" alt="Личные данные" />
          <span>Личные данные</span>
        </NavLink>
      </nav>
    </aside>
  )
}

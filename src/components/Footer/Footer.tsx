import { Logo } from '@/shared/ui/logo'
import { ROUTES } from '@/shared/lib/constants'
import { Link } from 'react-router-dom'

const baseLinkClass = 'text-[#253017] transition-colors duration-200 ease-in-out font-roboto'

const underlineLinkClass = `${baseLinkClass} hover:underline hover:underline-offset-3`
const normalLinkClass = baseLinkClass

export function Footer() {
  return (
    <footer className="bg-white p-8 text-[#253017]">
      <div className="mx-auto flex flex-col md:flex-row gap-12 md:gap-20">
        <div className="flex flex-col justify-between min-h-40 md:w-[20%]">
          <Logo />
          <span className="font-normal tracking-[2%] align-middle text-[12px] leading-[16px] text-[#69735D]">
            SkillSwap — {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex flex-col md:flex-row gap-12 mt-11.5 w-full md:grid md:grid-cols-3 md:gap-x-8">
          <div className="flex flex-col gap-3">
            <Link to={ROUTES.ABOUT} className={underlineLinkClass}>
              О проекте
            </Link>
            <Link to="/" className={underlineLinkClass}>
              Все навыки
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <Link to="/" className={normalLinkClass}>
              Контакты
            </Link>
            <Link to="/" className={normalLinkClass}>
              Блог
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <Link to="/" className={normalLinkClass}>
              Политика конфиденциальности
            </Link>
            <Link to="/" className={normalLinkClass}>
              Пользовательское соглашение
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

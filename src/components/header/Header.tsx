import { Logo } from '@/shared/ui/logo'
import { Input } from '@/shared/ui/input'
import { HeaderNav } from '@/components/header-nav'
import { Button } from '@/shared/ui/button'
import { ThemeIcon } from '@/shared/ui/theme-icon'

export function Header() {
  return (
    <div className="flex items-center justify-evenly gap-10 p-8 align-middle">
      <Logo />
      <HeaderNav className="flex-col" />
      <Input placeholder="Искать навык" className="h-10 w-2/4 min-w-[400px]" />

      <Button variant="link" className="text-[#253017]">
        <ThemeIcon />
      </Button>

      <div className="flex gap-2">
        <Button variant="outline" className="p-5">
          Войти
        </Button>
        <Button variant="default" className="p-5">
          Зарегистрироваться
        </Button>
      </div>
    </div>
  )
}

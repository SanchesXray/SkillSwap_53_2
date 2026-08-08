import { useNavigate } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'
import { XIcon } from 'lucide-react'
import { ROUTES } from '@/shared/lib/constants'

type RegisterRedirectionModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RegisterRedirectionModal({ open, onOpenChange }: RegisterRedirectionModalProps) {
  const navigate = useNavigate()

  const handleRedirect = () => {
    onOpenChange(false)
    navigate(ROUTES.REGISTER)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-13 items-center text-center py-20 px-15"
      >
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Закрыть"
          className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-[min(var(--radius-md),12px)] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <XIcon className="size-4" />
        </button>

        <div className="flex flex-col gap-8">
          <DialogHeader>
            <DialogTitle className="text-h2">Вы не авторизованы</DialogTitle>
            <DialogDescription className="text-body">
              Войдите в аккаунт или зарегистрируйтесь, чтобы добавлять понравившиеся карточки в
              избранное!
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="h-[48px] p-5"
              onClick={handleRedirect}
            >
              Войти
            </Button>
            <Button
              variant="default"
              className="h-[48px] p-5"
              onClick={handleRedirect}
            >
              Регистрация
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

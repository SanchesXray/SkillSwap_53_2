import { useNavigate } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'

type RegisterRedirectionModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RegisterRedirectionModal({ open, onOpenChange }: RegisterRedirectionModalProps) {
  const navigate = useNavigate()

  const handleRedirect = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-13 items-center text-center py-20 px-15">
        <div className="flex flex-col gap-8">
          <DialogHeader>
            <DialogTitle className="text-h2">Вы не авторизованы</DialogTitle>
            <DialogDescription className="text-body">
              Войдите в аккаунт или зарегистрируйтесь, чтобы добавлять понравившиеся карточки в избанное!
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="h-[48px] p-5"
              onClick={() => handleRedirect('/register')}
            >
              Войти
            </Button>
            <Button
              variant="default"
              className="h-[48px] p-5"
              onClick={() => handleRedirect('/register')}
            >
              Регистрация
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

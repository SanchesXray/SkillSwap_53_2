import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'
import personIcon from '@/shared/assets/icons/person-icon.svg'

export function LoginModal() {
  const handleSubmit = () => {
    console.log('Нажата кнопка: Войти. Редирект на страницу логина')
  }
  const handleCancel = () => {
    console.log('Нажата кнопка: Отмена. Закрыто диалоговое окно')
  }
  return (
    <Dialog>
      <form className="flex" >
        {/* В render у DialogTrigger можно положить любой элемент или функцию, возвращающую элемент, который будет
      являться триггером для диалогового окна */}
        <DialogTrigger render={<Button variant="outline">Открыть модальное окно</Button>} />
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-13 items-center text-center py-20 px-15"
        >
          <img src={personIcon} alt="" className="size-25" />
          <div className='flex flex-col gap-8'>
            <DialogHeader>
              <DialogTitle className="text-h2">Пожалуйста, войдите в аккаунт</DialogTitle>
              <DialogDescription className="text-body">
                Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-4 w-full">
              <DialogClose
                render={
                  <Button
                  variant="outline"
                  className="h-[48px] flex-1  p-5"
                  onClick={handleCancel}>
                    Отмена
                  </Button>
                }
              />
              <Button
                type="submit"
                variant="default"
                className="h-[48px] flex-1 p-5"
                onClick={handleSubmit}>
                  Войти
              </Button>
            </div>
          </div>
        </DialogContent>
      </form>
    </Dialog>
  )
}

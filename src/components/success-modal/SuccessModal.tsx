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

export function SuccessModal() {

  return (
    <Dialog>
      <div className="flex" >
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
              <DialogTitle className="text-h2">Ваше предложение создано</DialogTitle>
              <DialogDescription className="text-body">
                Теперь вы можете предложить обмен
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center">
              <DialogClose
                render={
                  <Button
                  variant="default"
                  className="h-[48px] flex-1 p-5">
                    Готово
                  </Button>
                }
              />
            </div>
          </div>
        </DialogContent>
      </div>
    </Dialog>
  )
}

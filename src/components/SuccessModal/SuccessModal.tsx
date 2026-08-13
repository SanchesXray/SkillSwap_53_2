import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'

const personIcon = '/assets/icons/person-icon.svg'

type SuccessModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  buttonText?: string
  icon?: string
  onConfirm?: () => void
}

export function SuccessModal({
  open,
  onOpenChange,
  title = 'Ваше предложение создано',
  description = 'Теперь вы можете предложить обмен',
  buttonText = 'Готово',
  icon = personIcon,
  onConfirm,
}: SuccessModalProps) {
  const handleConfirm = () => {
    onConfirm?.()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-13 items-center text-center py-20 px-15"
      >
        <img src={icon} alt="" className="size-25" />
        
        <div className="flex flex-col gap-8 w-full">
          <DialogHeader>
            <DialogTitle className="text-h2">{title}</DialogTitle>
            <DialogDescription className="text-body text-gray-600">
              {description}
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center w-full">
            <Button
              variant="default"
              className="h-[48px] flex-1 p-5 bg-[#ABD27A] hover:bg-[#DEEBC5] text-gray-900"
              onClick={handleConfirm}
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
import { Dialog, DialogContent } from '@/shared/ui/dialog'
import successCircle from '/assets/icons/success-circle.svg'
import { Button } from '@/shared/ui/button'

interface IRegistrationStep4 {
  open: boolean
  onClose: () => void
}

export function EndRegistrationModal({ open, onClose }: IRegistrationStep4): React.JSX.Element {
  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-[556px] py-16 sm:max-w-[556px]" showCloseButton={false}>
        <div className="flex flex-col gap-13 items-center">
          <img src={successCircle} alt="success_circle" className="w-[75px] h-[75px]" />
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3 items-center">
              <div className="text-[#253017] font-[var(--font-heading)] font-medium text-[24px] leading-[28px]">
                Ваше предложение создано
              </div>
              <div className="text-[#253017] font-[var(--font-sans)] font-normal text-[16px] leading-[28px]">
                Теперь вы можете предложить обмен
              </div>
            </div>
            <Button variant="default" size="lg" onClick={() => onClose()}>
              Готово
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

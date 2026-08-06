import { Dialog, DialogContent } from '@/shared/ui/dialog'
import { SkillCard } from '../SkillCard'
import type { IRegisterForm } from './types'

interface IRegistrationStep4 {
  open: boolean
  onClose: () => void
  onSubmit: () => void
  form: IRegisterForm
  isSubmitting?: boolean
  error?: string
}

export function RegistrationStep4({
  open,
  onClose,
  onSubmit,
  form,
  isSubmitting,
  error,
}: IRegistrationStep4): React.JSX.Element {
  const category = [form.skillCategoryName, form.skillSubcategoryName]
    .filter(Boolean)
    .join(' / ')

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-[1024px] pt-10 sm:max-w-[1024px]" showCloseButton={false}>
        <div className="flex flex-col gap-2 items-center">
          <div className="text-[#253017] font-[var(--font-heading)] font-medium text-[24px] leading-[28px]">Ваше предложение</div>
          <div className="text-[#253017] font-[var(--font-sans)] font-normal text-[12px] leading-[16px]">
            Пожалуйста, проверьте и подтвердите правильность данных
          </div>
        </div>
        {error && (
          <p role="alert" className="text-center text-[12px] leading-[16px] text-destructive">
            {error}
          </p>
        )}
        <SkillCard
          title={form.skillName}
          category={category}
          description={form.description}
          images={form.images}
          onClose={onClose}
          onSubmit={onSubmit}
          isRegistration
          isSubmitting={isSubmitting}
        />
      </DialogContent>
    </Dialog>
  )
}

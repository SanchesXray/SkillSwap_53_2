import { useState } from 'react'
import { Dialog, DialogContent } from '@/shared/ui/dialog'
import { Button } from '@/shared/ui/button'
import { Loader2 } from 'lucide-react'

import { getAuthUser } from '@/features/auth/model/authUtils'
import { createNotification } from '@/api/notificationApi'
import { offerExchange } from '@/api/exchangesApi'


type OfferExchangeModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  skillId: string
  skillName: string
  receiverId: string
  receiverName: string
  onSuccess?: () => void
}

export function OfferExchangeModal({
  open,
  onOpenChange,
  skillId,
  skillName,
  receiverId,
  receiverName,
  onSuccess,
}: OfferExchangeModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    const currentUser = getAuthUser()
    if (!currentUser) {
      setError('Пожалуйста, войдите в систему')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      await offerExchange(
        skillId,
        skillName,
        receiverId,
        currentUser.id,
        '' // без сообщения
      )

      // 2. Уведомление для получателя
      await createNotification(
        receiverId,
        currentUser.id,
        'exchange_offer',
        `${currentUser.name} предлагает обменяться навыком "${skillName}"`,
        `Навык: ${skillName}`
      )

      // 3. Уведомление для отправителя
      await createNotification(
        currentUser.id,
        currentUser.id,
        'exchange_offer',
        `Вы предложили обмен навыком "${skillName}" пользователю ${receiverName}`,
        `Навык: ${skillName}`
      )

      onSuccess?.()
    } catch (err) {
      setError('Не удалось отправить предложение')
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md text-center flex flex-col items-center gap-6 py-12 px-8"
      >
        {/* Иконка */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ABD27A]/20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-[#ABD27A]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold text-gray-900">
            Предложить обмен
          </h2>
          <p className="text-gray-600 max-w-sm mx-auto">
            Вы действительно хотите предложить обмен навыком{' '}
            <strong className="text-gray-900">«{skillName}»</strong> пользователю{' '}
            <strong className="text-gray-900">{receiverName}</strong>?
          </p>
        </div>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <div className="flex gap-3 w-full max-w-xs">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Отмена
          </Button>
          <Button
            className="flex-1 bg-[#ABD27A] hover:bg-[#DEEBC5] text-gray-900"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Отправка...
              </>
            ) : (
              'Отправить'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
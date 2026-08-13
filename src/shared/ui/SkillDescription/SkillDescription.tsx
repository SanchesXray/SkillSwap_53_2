import { Clock } from 'lucide-react'
import { Button } from '../button'
import { getAuthUser } from '@/features/auth/model/authUtils'

export type SkillDescriptionProps = {
  title: string
  breadcrumbs: string
  description: string
  skillId?: string
  authorId?: string
  isOwner?: boolean
  isExchangeOffered?: boolean
  onProposeExchange?: () => void
}

export const SkillDescription = ({
  title,
  breadcrumbs,
  description,
  authorId,
  onProposeExchange,
  isExchangeOffered = false,
}: SkillDescriptionProps) => {
  const currentUser = getAuthUser()
  const isOwnProfile = currentUser?.id === authorId

  const isDisabled = isOwnProfile || isExchangeOffered
  const buttonText = isOwnProfile 
    ? 'Это ваш навык' 
    : isExchangeOffered 
      ? 'Обмен предложен' 
      : 'Предложить обмен'

  const buttonClasses = isOwnProfile
    ? 'bg-gray-100 text-gray-400 cursor-not-allowed hover:bg-gray-100 border-gray-200'
    : isExchangeOffered
      ? 'bg-white text-gray-900 cursor-not-allowed hover:bg-white opacity-100 border-[#ABD27A] border-1'
      : 'bg-[#ABD27A] hover:bg-[#DEEBC5] text-gray-900 border-transparent'
  return (
    <div className="flex flex-col min-w-0 w-full gap-6 justify-between">
      <div className="flex flex-col gap-5 min-w-0 items-start">
        <div className="flex flex-col items-start gap-2">
          <h1 className="min-w-0 text-3xl font-semibold leading-[125%] tracking-[-0.01em]">
            {title}
          </h1>
          <span className="text-[var(--color-caption)] text-xs leading-[133%] tracking-[0.02em]">
            {breadcrumbs}
          </span>
        </div>

        <div className="text-sm leading-[170%] text-[#111827]">
          {description || 'Детальное описание отсутствует.'}
        </div>
      </div>

      <Button
        variant="default"
        className={`w-full h-12  disabled:opacity-100 disabled:cursor-not-allowed text-base font-medium rounded-lg flex items-center justify-center gap-2 ${buttonClasses}`}
        onClick={onProposeExchange}
        disabled={isDisabled}
      >
          {isExchangeOffered && <Clock className="w-5 h-5 text-gray-900" />}
        {buttonText}
      </Button>
    </div>
  )
}
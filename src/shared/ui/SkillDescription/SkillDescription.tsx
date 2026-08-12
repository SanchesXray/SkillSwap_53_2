import { Button } from '../button'
import { getAuthUser } from '@/features/auth/model/authUtils'

export type SkillDescriptionProps = {
  title: string
  breadcrumbs: string
  description: string
  skillId?: string
  authorId?: string
  onProposeExchange?: () => void
}

export const SkillDescription = ({
  title,
  breadcrumbs,
  description,
  authorId,
  onProposeExchange,
}: SkillDescriptionProps) => {
  const currentUser = getAuthUser()
  const isOwnProfile = currentUser?.id === authorId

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

      {!isOwnProfile && (
        <Button
          variant="default"
          className="w-full h-12"
          onClick={onProposeExchange}
        >
          Предложить обмен
        </Button>
      )}
    </div>
  )
}
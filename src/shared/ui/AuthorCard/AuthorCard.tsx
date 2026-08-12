import { useState } from 'react'
import { Heart } from 'lucide-react'
import type { Skill, User } from '@/shared/types'
import { getAuthUser } from '@/features/auth/model/authUtils'
import { RegisterRedirectionModal } from '@/components/RegisterRedirectionModal'

interface AuthorCardProps {
  author: User
  skills: Skill[]
}

export const AuthorCard = ({ author, skills }: AuthorCardProps) => {
  const teachSkill = skills.filter((skill) => skill.type === 'teach')
  const learnSkill = skills.filter((skill) => skill.type === 'learn')

  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(author.likeCount || 0)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!getAuthUser()) {
      setIsAuthModalOpen(true)
      return
    }

    const next = !isLiked
    setIsLiked(next)
    setLikesCount((c) => (next ? c + 1 : Math.max(0, c - 1)))
  }


  const getSkillColor = (skill: Skill | null): string => {
    if (!skill) return '#6B7280'
    return skill.color || '#6B7280'
  }

  const tagClassName = `
    inline-block truncate rounded-full
    px-3 py-1.5 text-xs font-normal leading-4
    text-[#253017]
  `

  return (
    <div
      className={`
        w-[324px] bg-white p-5
        
        flex flex-col
      `}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          {author.avatarUrl ? (
            <img
              src={author.avatarUrl}
              alt={`Аватар пользователя ${author.name}`}
              className="h-14 w-14 self-center rounded-full object-cover flex-shrink-0"
            />
          ) : null}

          <div className="flex flex-col gap-1">
            <h2 className="font-medium text-2xl leading-[117%] tracking-[-0.01em]">
              {author.name}
            </h2>
            <p className="text-xs leading-[133%] tracking-[0.02em]">
              {author.location}, {author.age}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handleLike}
              aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
              className={`flex w-full justify-end items-center gap-1.5 px-2 rounded-lg ${isLiked ? 'text-red-500' : 'text-gray-400'}`}
            >
              <Heart className={`${isLiked ? 'fill-red-500' : ''} size-5`} />
            </button>
            <span className="text-sm">{likesCount}</span>
          </div>
        </div>

        {author.aboutMe && (
          <div className="leading-[150%] tracking-[0.02em]">
            <p>{author.aboutMe}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-[14px]">
        <h4 className="leading-[150%] tracking-[0.02em]">Может научить</h4>
        {teachSkill.length > 0 ? (
          teachSkill.map((skill) => (
            <div key={skill.id} className="flex flex-wrap items-center gap-2">
              <span
                className={`${tagClassName} max-w-full`}
                style={{ backgroundColor: getSkillColor(skill) }}
              >
                {skill.name}
              </span>

              {skill.tags && skill.tags.length > 0 ? (
                <>
                  {skill.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={`${skill.id}-tag-${idx}`}
                      className={tagClassName}
                      style={{ backgroundColor: getSkillColor(skill) }}
                      title={tag}
                    >
                      {tag}
                    </span>
                  ))}
                  {skill.tags.length > 2 && (
                    <span className={`${tagClassName} shrink-0 bg-blue-100`}>
                      +{skill.tags.length - 2}
                    </span>
                  )}
                </>
              ) : null}
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-400">Не указано</div>
        )}
      </div>

      <div className="flex flex-col gap-[14px]">
        <h4 className="leading-[150%] tracking-[0.02em]">Хочет научиться</h4>
        {learnSkill.length > 0 ? (
          learnSkill.map((skill) => (
            <div key={skill.id} className="flex flex-wrap items-center gap-2">
              <span
                className={`${tagClassName} max-w-full`}
                style={{ backgroundColor: getSkillColor(skill) }}
              >
                {skill.name}
              </span>

              {skill.tags && skill.tags.length > 0 ? (
                <>
                  {skill.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={`${skill.id}-tag-${idx}`}
                      className={tagClassName}
                      style={{ backgroundColor: getSkillColor(skill) }}
                      title={tag}
                    >
                      {tag}
                    </span>
                  ))}

                  {skill.tags.length > 2 && (
                    <span className={`${tagClassName} shrink-0 bg-blue-100`}>
                      +{skill.tags.length - 2}
                    </span>
                  )}
                </>
              ) : null}
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-400">Не указано</div>
        )}
      </div>

      <RegisterRedirectionModal
        open={isAuthModalOpen}
        onOpenChange={setIsAuthModalOpen}
      />
    </div>
  )
}
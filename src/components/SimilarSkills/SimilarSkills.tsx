import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserCard } from '@/components/UserCard'
import { toggleLike } from '@/api/userApi'
import { getAuthUser } from '@/features/auth/model/authUtils'
import type { Skill, User } from '@/shared/types'

interface SimilarSkillsProps {
  skills: Skill[]
  users: User[]
  allSkills: Skill[]
}

export const SimilarSkills = ({
  skills,
  users: usersProp,
  allSkills: _allSkills,
}: SimilarSkillsProps) => {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [visibleCards, setVisibleCards] = useState(1)
  const [maxTranslate, setMaxTranslate] = useState(0)
  const [users, setUsers] = useState(usersProp)

  useEffect(() => {
    setUsers(usersProp)
  }, [usersProp])

  const getAuthor = (authorId: string) => {
    return users.find((user) => user.id === authorId)
  }

  const handleLike = async (userId: string, isLiked: boolean): Promise<void> => {
    const currentUserId = getAuthUser()?.id

    try {
      await toggleLike(userId, isLiked)

      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? {
                ...user,
                likeCount: isLiked ? (user.likeCount || 0) + 1 : (user.likeCount || 0) - 1,
                likedBy:
                  isLiked && currentUserId
                    ? [...(user.likedBy || []), currentUserId]
                    : (user.likedBy || []).filter((id) => id !== currentUserId),
              }
            : user
        )
      )
    } catch (error) {
      console.error('Ошибка лайка:', error)
    }
  }

  const navigate = useNavigate()

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current

    if (!viewport || !track) return

    const calculate = () => {
      const firstCard = track.firstElementChild as HTMLElement | null

      if (!firstCard) return

      const gap = parseFloat(getComputedStyle(track).gap)

      const cardStep = firstCard.offsetWidth + gap

      setStep(cardStep)

      const visible = Math.floor((viewport.clientWidth + gap) / cardStep)

      setVisibleCards(Math.max(visible, 1))

      setMaxTranslate(Math.max(track.scrollWidth - viewport.clientWidth, 0))
    }

    calculate()

    const observer = new ResizeObserver(calculate)

    observer.observe(viewport)

    return () => observer.disconnect()
  }, [skills])

  const maxIndex = Math.max(skills.length - visibleCards, 0)

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  if (!skills.length) {
    return null
  }

  const translate = Math.min(currentIndex * step, maxTranslate)

  return (
    <section className="w-full">
      <h2 className="leading-[117%] tracking-[-0.01em]">Похожие предложения</h2>

      <div className="relative flex items-center">
        {currentIndex > 0 && (
          <button
            className="absolute z-10 flex justify-center items-center w-8 h-8 border-none rounded-full opacity-80 bg-[var(--color-disabled)] cursor-pointer left-0 lg:left-[-17px]"
            onClick={handlePrev}
            aria-label="Предыдущие навыки"
          >
            ‹
          </button>
        )}

        <div className="w-full overflow-hidden" ref={viewportRef}>
          <div
            className="flex gap-6 transition-transform duration-300 ease"
            ref={trackRef}
            style={{
              transform: `translateX(-${translate}px)`,
            }}
          >
            {skills.map((skill) => {
              const author = getAuthor(skill.authorId)

              if (!author) return null

              const currentUserId = getAuthUser()?.id

              const userCardUser = {
                id: author.id,
                avatarUrl: author.avatarUrl || '/default-avatar.png',
                name: author.name,
                location: author.location,
                age: author.age,
                gender: author.gender,
                likeCount: author.likeCount || 0,
                aboutMe: author.aboutMe || '',
                email: author.email || '',
                skillCanTeach: author.skillCanTeach ?? null,
                subcategoriesWantToLearn: author.subcategoriesWantToLearn || [],
                favouriteSkills: author.favouriteSkills || [],
                isLiked: currentUserId ? (author.likedBy?.includes(currentUserId) ?? false) : false,
              }

              return (
                <div
                  className="flex-[0_0_320px]"
                  key={`${skill.authorId}-${skill.type}-${skill.id}`}
                >
                  <UserCard
                    user={userCardUser}
                    onLearnMore={() =>
                      navigate(`/skill/${skill.id}?authorId=${encodeURIComponent(author.id)}`)
                    }
                    onLike={handleLike}
                    className="w-full"
                  />
                </div>
              )
            })}
          </div>
        </div>

        {currentIndex < maxIndex && (
          <button
            className="absolute z-10 flex justify-center items-center w-8 h-8 border-none rounded-full opacity-80 bg-[var(--color-disabled)] cursor-pointer right-0 lg:right-[15px]"
            onClick={handleNext}
            aria-label="Следующие навыки"
          >
            ›
          </button>
        )}
      </div>
    </section>
  )
}
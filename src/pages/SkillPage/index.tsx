import { useEffect, useState } from 'react'
import { useParams, useLocation, useSearchParams } from 'react-router-dom'

import { getAuthUser } from '@/features/auth/model/authUtils'
import { clearCurrentSkill } from '@/entities/skill/model/skillsSlice'
import { fetchSkillById } from '@/entities/skill/model/thunks'
import { getUserById } from '@/entities/user/api/getUserById'
import { getSkillsByAuthor } from '@/entities/skill/api/getSkillsByAuthor'
import { getSimilarSkills } from '@/entities/skill/api/getSimilarSkills'
import { fetchUsers } from '@/api/users'
import { toggleLike } from '@/api/userApi'
import { SkillCard } from '@/components/SkillCard'

import type { Skill, User } from '@/shared/types'

import {
  selectCurrentSkill,
  selectCurrentSkillError,
  selectCurrentSkillLoading,
} from '@/entities/skill/model/selectors'

import { useAppDispatch, useAppSelector } from '@/store/hooks'

import { UserCard } from '@/components/UserCard'
import { SimilarSkills } from '@/components/SimilarSkills'
import { SuccessModal } from '@/components/SuccessModal'
import { RegisterRedirectionModal } from '@/components/RegisterRedirectionModal'

import { createNotification } from '@/api/notificationApi'
import { offerExchange } from '@/api/exchangesApi'

export default function SkillPage() {
  const { id: skillId } = useParams()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const dispatch = useAppDispatch()
  const skill = useAppSelector(selectCurrentSkill)
  const error = useAppSelector(selectCurrentSkillError)
  const isLoading = useAppSelector(selectCurrentSkillLoading)
  const routeState = location.state as { authorId?: string; showSuccessModal?: boolean } | null
  const authorId = searchParams.get('authorId') ?? routeState?.authorId

  const [author, setAuthor] = useState<User | null>(null)
  const [authorSkills, setAuthorSkills] = useState<Skill[]>([])
  const [similarSkills, setSimilarSkills] = useState<Skill[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [isLiked, setIsLiked] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [isExchangeOffered, setIsExchangeOffered] = useState(false)
  const [isLoadingExchange, setIsLoadingExchange] = useState(false)

  const handleLike = async () => {
    const currentUser = getAuthUser()

    if (!currentUser) {
      setIsAuthModalOpen(true)
      return
    }

    if (!author) return

    const newState = !isLiked
    setIsLiked(newState)

    try {
      await toggleLike(author.id, newState)
    } catch (error) {
      setIsLiked(!newState)
      console.error('Ошибка лайка:', error)
    }
  }

  const createExchangeAndNotify = async (
    skillId: string,
    skillName: string,
    receiverId: string,
    senderId: string
  ) => {
    if (isLoadingExchange) return
    setIsLoadingExchange(true)

    try {
      const currentUser = getAuthUser()

      await offerExchange(
        skillId,
        skillName,
        receiverId,
        senderId,
        ''
      )

      await createNotification(
        receiverId,
        senderId,
        'offer',
        `${currentUser?.name || 'Пользователь'} предлагает обменяться навыком "${skillName}"`,
        `Навык: ${skillName}`,
        skillId,
        receiverId
      )

      await createNotification(
        senderId,
        senderId,
        'offer',
        `Вы предложили обмен навыком "${skillName}"`,
        `Навык: ${skillName}`,
        skillId,
        receiverId
      )

      setIsSuccessModalOpen(true)
      setIsExchangeOffered(true)

      if (skillId) {
        const key = `exchange_offered_${skillId}`
        localStorage.setItem(key, 'true')
      }
    } catch (error) {
      console.error('Ошибка создания обмена:', error)
    } finally {
      setIsLoadingExchange(false)
    }
  }

  const handleOpenOfferModal = () => {
    const currentUser = getAuthUser()

    if (!currentUser) {
      setIsAuthModalOpen(true)
      return
    }

    if (author?.id === currentUser.id) {
      return
    }

    if (skill) {
      createExchangeAndNotify(skill.id, skill.name, skill.authorId, currentUser.id)
    }
  }

  useEffect(() => {
    if (skillId) {
      const key = `exchange_offered_${skillId}`
      const offered = localStorage.getItem(key) === 'true'
      setIsExchangeOffered(offered)
    }
  }, [skillId])

  useEffect(() => {
    if (location.state?.showSuccessModal) {
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [skillId, authorId])

  useEffect(() => {
    if (!skillId) return

    setAuthor(null)
    setAuthorSkills([])
    setSimilarSkills([])
    setIsLiked(false)
    setIsExchangeOffered(false)

    if (authorId) {
      dispatch(fetchSkillById({ id: skillId, authorId }))
    } else {
      dispatch(fetchSkillById(skillId))
    }
  }, [dispatch, skillId, authorId])

  useEffect(() => {
    return () => {
      dispatch(clearCurrentSkill())
    }
  }, [dispatch])

  useEffect(() => {
    if (!skill) return

    const currentSkill = skill
    let cancelled = false

    async function loadAuthor() {
      try {
        const [currentAuthor, skills] = await Promise.all([
          getUserById(currentSkill.authorId),
          getSkillsByAuthor(currentSkill.authorId),
        ])

        if (cancelled) return

        setAuthor(currentAuthor)
        setAuthorSkills(skills)

        const currentUser = getAuthUser()
        setIsLiked(
          currentUser ? (currentAuthor?.likedBy?.includes(currentUser.id) ?? false) : false
        )
      } catch (error) {
        console.error(error)
      }
    }

    loadAuthor()

    return () => {
      cancelled = true
    }
  }, [skill])

  useEffect(() => {
    if (!skill) return

    const currentSkill = skill
    let cancelled = false

    async function loadSimilarSkills() {
      try {
        const [skills, usersData] = await Promise.all([
          getSimilarSkills(currentSkill.category, currentSkill.id),
          fetchUsers(),
        ])

        if (cancelled) return

        setSimilarSkills(skills)
        setUsers(usersData)
      } catch (error) {
        console.error(error)
      }
    }

    loadSimilarSkills()

    return () => {
      cancelled = true
    }
  }, [skill])

  if (error) {
    return (
      <main className="flex w-full min-h-[calc(100vh-80px)] items-center justify-center">
        <p className="m-0 text-[var(--color-text-primary)] font-medium text-2xl leading-8">
          {error}
        </p>
      </main>
    )
  }

  if (isLoading || !skill) {
    return (
      <main className="flex w-full min-h-[calc(100vh-80px)] items-center justify-center">
        <p className="m-0 text-[var(--color-text-primary)] font-medium text-2xl leading-8">
          Загрузка...
        </p>
      </main>
    )
  }

  const skillImages = skill.images?.length 
    ? skill.images 
    : (skill.imageUrl ? [skill.imageUrl] : [])
  
  const galleryImages = [
    ...skillImages,
    ...(author?.images || []),
  ].filter(Boolean) as string[]

  return (
    <main className="flex flex-col gap-[60px] w-full max-w-[1368px] mx-auto pt-[32px] pb-[40px] px-0">
      <section className="grid grid-cols-[324px_minmax(0,1fr)] items-stretch gap-6 max-md:grid-cols-1">
        {author && (
          <div className="w-full max-w-[324px]">
            <UserCard user={author} />
          </div>
        )}

        <SkillCard
          title={skill.name}
          category={`${skill.category} / ${skill.name}`}
          description={skill.description}
          images={galleryImages}
          authorId={skill.authorId}
          isExchangeOffered={isExchangeOffered}
          onSubmit={handleOpenOfferModal}
          isLiked={isLiked}
          onLike={handleLike}
        />
      </section>

      <section>
        <SimilarSkills skills={similarSkills} users={users} allSkills={authorSkills} />
      </section>

      <SuccessModal
        open={isSuccessModalOpen}
        onOpenChange={setIsSuccessModalOpen}
        title="Вы предложили обмен"
        description={`Вы предложили обмен навыком "${skill.name}". Теперь дождитесь подтверждения. Вам придёт уведомление.`}
        buttonText="Готово"
        icon="/assets/icons/person-icon.svg"
      />

      <RegisterRedirectionModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
    </main>
  )
}
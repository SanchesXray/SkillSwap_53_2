import { useEffect, useState } from 'react'
import { useParams, useLocation, useSearchParams } from 'react-router-dom'
import { Heart } from 'lucide-react'

import { cn } from '@/shared/lib/utils'
import { getAuthUser } from '@/features/auth/model/authUtils'
import { clearCurrentSkill } from '@/entities/skill/model/skillsSlice'
import { fetchSkillById } from '@/entities/skill/model/thunks'
import { getUserById } from '@/entities/user/api/getUserById'
import { getSkillsByAuthor } from '@/entities/skill/api/getSkillsByAuthor'
import { getSimilarSkills } from '@/entities/skill/api/getSimilarSkills'
import { fetchUsers } from '@/api/users'

import type { Skill, User } from '@/shared/types'

import {
  selectCurrentSkill,
  selectCurrentSkillError,
  selectCurrentSkillLoading,
} from '@/entities/skill/model/selectors'

import { useAppDispatch, useAppSelector } from '@/store/hooks'

import { SkillDescription } from '@/shared/ui/SkillDescription/SkillDescription'
import { AuthorCard } from '@/shared/ui/AuthorCard/AuthorCard'
import { SkillDescriptionAndGallery } from '@/shared/ui/SkillDescriptionAndGallery'
import { SimilarSkills } from '@/components/SimilarSkills'
import { GallerySwiper } from '@/components/swiper'
import { SuccessModal } from '@/components/SuccessModal'
import { RegisterRedirectionModal } from '@/components/RegisterRedirectionModal'

import MoreSquareIcon from '../../../public/assets/skill-card/icons/more-square.svg?react'
import ShareIcon from '../../../public/assets/skill-card/icons/share.svg?react'
import { createNotification } from '@/api/notificationApi'
import { offerExchange } from '@/api/exchangesApi'

const ICON_BUTTON_CLASS =
  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-radius-lg text-inherit transition-colors hover:bg-[var(--color-disabled)]'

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

  const handleLike = () => {
    if (!getAuthUser()) {
      setIsAuthModalOpen(true)
      return
    }
    setIsLiked((liked) => !liked)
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
        `Навык: ${skillName}`
      )

      await createNotification(
        senderId,
        senderId,
        'offer',
        `Вы предложили обмен навыком "${skillName}"`,
        `Навык: ${skillName}`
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
            <AuthorCard author={author} skills={authorSkills} />
          </div>
        )}

        <div className="min-w-0 rounded-[1rem] max-md:p-[20px_12px] bg-[var(--card)] rounded-radius-lg px-[52px] pt-[32px] pb-[40px]">
          <div className="flex justify-end items-center gap-4 mb-6">
            <button
              type="button"
              onClick={handleLike}
              aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] text-inherit transition-colors hover:bg-[var(--color-disabled)]"
            >
              <Heart className={cn('h-6 w-6', isLiked && 'fill-red-500 text-red-500')} />
            </button>
            <button type="button" aria-label="Поделиться" className={ICON_BUTTON_CLASS}>
              <ShareIcon className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Больше" className={ICON_BUTTON_CLASS}>
              <MoreSquareIcon className="h-6 w-6" />
            </button>
          </div>

          <SkillDescriptionAndGallery
            description={
              <SkillDescription
                title={skill.name}
                breadcrumbs={`${skill.category} / ${skill.name}`}
                description={skill.description}
                skillId={skill.id}
                authorId={skill.authorId}
                onProposeExchange={handleOpenOfferModal}
                isExchangeOffered={isExchangeOffered}
              />
            }
            gallery={galleryImages.length > 0 ? <GallerySwiper images={galleryImages} /> : null}
          />
        </div>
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
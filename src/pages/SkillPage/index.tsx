import { useEffect, useState } from 'react'
import { useParams, useLocation, useSearchParams } from 'react-router-dom'

import { fetchSkillById } from '@/entities/skill/model/thunks'
import { getUserById } from '@/entities/user/api/getUserById'
import { getSkillsByAuthor } from '@/entities/skill/api/getSkillsByAuthor'
import { getSimilarSkills } from '@/entities/skill/api/getSimilarSkills'
import { fetchUsers } from '@/api/users'

import type { Skill, User } from '@/shared/types'

import { selectCurrentSkill, selectCurrentSkillError } from '@/entities/skill/model/selectors'

import { useAppDispatch, useAppSelector } from '@/store/hooks'

import likeIcon from '/assets/skill-card/icons/like.svg'
import { SkillDescription } from '@/shared/ui/SkillDescription/SkillDescription'

import { AuthorCard } from '@/shared/ui/AuthorCard/AuthorCard'
import { SkillDescriptionAndGallery } from '@/shared/ui/SkillDescriptionAndGallery'
import { SimilarSkills } from '@/components/SimilarSkills'
import { GallerySwiper } from '@/components/swiper'

import MoreSquareIcon from '../../../public/assets/skill-card/icons/more-square.svg?react'
import ShareIcon from '../../../public/assets/skill-card/icons/share.svg?react'

export default function SkillPage() {
  const { id: skillId } = useParams()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const authorId = searchParams.get('authorId') ?? (location.state as { authorId?: string })?.authorId
  const dispatch = useAppDispatch()
  const skill = useAppSelector(selectCurrentSkill)
  const error = useAppSelector(selectCurrentSkillError)

  const [author, setAuthor] = useState<User | null>(null)
  const [authorSkills, setAuthorSkills] = useState<Skill[]>([])
  const [similarSkills, setSimilarSkills] = useState<Skill[]>([])
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    if (location.state?.showSuccessModal) {
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  useEffect(() => {
    if (skillId) {
      if (authorId) dispatch(fetchSkillById({ id: skillId, authorId }))
      else dispatch(fetchSkillById(skillId))
    }
  }, [dispatch, skillId, authorId])

  useEffect(() => {
    if (!skill) return

    const currentSkill = skill

    async function loadAuthor() {
      try {
        const [currentAuthor, skills] = await Promise.all([
          getUserById(currentSkill.authorId),
          getSkillsByAuthor(currentSkill.authorId),
        ])

        setAuthor(currentAuthor)
        setAuthorSkills(skills)
      } catch (error) {
        console.error(error)
      }
    }

    loadAuthor()
  }, [skill])

  useEffect(() => {
    if (!skill) return

    const currentSkill = skill

    async function loadSimilarSkills() {
      try {
        const [skills, usersData] = await Promise.all([
          getSimilarSkills(currentSkill.category, currentSkill.id),
          fetchUsers(),
        ])

        setSimilarSkills(skills)
        setUsers(usersData)
      } catch (error) {
        console.error(error)
      }
    }

    loadSimilarSkills()
  }, [skill])

  if (error) {
    return (
      <main className="flex w-full min-h-[calc(100vh-80px)] items-center justify-center">
        <p className="m-0 text-[var(--color-text-primary)] font-medium text-2xl leading-8">{error}</p>
      </main>
    )
  }

  if (!skill) {
    return (
      <main className="flex w-full min-h-[calc(100vh-80px)] items-center justify-center">
        <p className="m-0 text-[var(--color-text-primary)] font-medium text-2xl leading-8">
          Навык не найден
        </p>
      </main>
    )
  }

  const galleryImages = [
    ...(author?.images || []),
    ...(skill.imageUrl ? [skill.imageUrl] : []),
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
            <img src={likeIcon} alt="" aria-hidden="true" />
            <button type="button" aria-label="Поделиться" className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] text-inherit transition-colors hover:bg-[var(--color-disabled)]">
              <ShareIcon className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Больше" className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] text-inherit transition-colors hover:bg-[var(--color-disabled)]">
              <MoreSquareIcon className="h-6 w-6" />
            </button>
          </div>

          <SkillDescriptionAndGallery
            description={
              <SkillDescription
                title={skill.name}
                breadcrumbs={skill.category}
                description={skill.description}
                skillId={skill.id}
                authorId={skill.authorId}
                onProposeExchange={() => {
                  console.log('Предложить обмен:', skill.id)
                }}
              />
            }
            gallery={galleryImages.length > 0 ? <GallerySwiper images={galleryImages} /> : null}
          />
        </div>
      </section>

      <section>
        <SimilarSkills skills={similarSkills} users={users} allSkills={authorSkills} />
      </section>
    </main>
  )
}

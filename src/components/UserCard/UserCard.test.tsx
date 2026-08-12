import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { UserCard } from './UserCard'
import dbData from '../../../server/db.json' with { type: 'json' }
import type { UserCardUser, Skill } from '@/shared/types'

vi.mock('@/features/auth/model/authUtils', () => ({
  getAuthUser: () => ({ id: 'test-user' }),
}))

const getMockUserFromDb = (index: number = 0): UserCardUser => {
  const user = dbData.users[index] || dbData.users[0]
  return {
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl || '/default-avatar.png',
    location: user.location || 'Город не указан',
    age: user.age || 'Возраст не указан',
    gender: user.gender as 'Мужской' | 'Женский',
    likeCount: user.likeCount || 0,
    aboutMe: user.aboutMe || '',
    email: user.email || '',
    isLiked: false,
    skillCanTeach: (user.skillCanTeach as Skill) || null,
    subcategoriesWantToLearn: (user.subcategoriesWantToLearn as unknown as Skill[]) || [],
    favouriteSkills: (user.favouriteSkills as unknown as Skill[]) || [],
  }
}

const renderWithRouter = (component: React.ReactNode) => {
  return render(<MemoryRouter>{component}</MemoryRouter>)
}

describe('UserCard', () => {
  it('рендерит имя пользователя из db.json', () => {
    const user = getMockUserFromDb(0)
    renderWithRouter(<UserCard user={user} />)
    expect(screen.getByText(user.name)).toBeInTheDocument()
  })

  it('рендерит локацию и возраст из db.json', () => {
    const user = getMockUserFromDb(0)
    renderWithRouter(<UserCard user={user} />)
    const locationText = `${user.location}, ${user.age}`
    expect(screen.getByText(locationText)).toBeInTheDocument()
  })

  it('рендерит навык "Может научить" из db.json', () => {
    const user = getMockUserFromDb(0)
    renderWithRouter(<UserCard user={user} />)
    if (user.skillCanTeach) {
      expect(screen.getByText(user.skillCanTeach.name)).toBeInTheDocument()
    } else {
      expect(screen.getByText('Не указано')).toBeInTheDocument()
    }
  })

  it('рендерит навыки "Хочет научиться" из db.json', () => {
    const user = getMockUserFromDb(0)
    renderWithRouter(<UserCard user={user} />)
    if (user.subcategoriesWantToLearn.length > 0) {
      const firstSkill = user.subcategoriesWantToLearn[0]
      expect(screen.getByText(firstSkill.name)).toBeInTheDocument()
    } else {
      expect(screen.getByText('Не указано')).toBeInTheDocument()
    }
  })

  it('показывает "+N" если навыков больше 2', () => {
    const user = getMockUserFromDb(0)
    const userWithManySkills = {
      ...user,
      subcategoriesWantToLearn: [
        { ...user.subcategoriesWantToLearn[0], id: '1', name: 'Навык 1' },
        { ...user.subcategoriesWantToLearn[0], id: '2', name: 'Навык 2' },
        { ...user.subcategoriesWantToLearn[0], id: '3', name: 'Навык 3' },
      ],
    }
    renderWithRouter(<UserCard user={userWithManySkills} />)
    expect(screen.getByText('+1')).toBeInTheDocument()
  })

  it('показывает "Не указано" если нет навыка "Может научить"', () => {
    const user = getMockUserFromDb(0)
    const userWithoutTeachSkill = {
      ...user,
      skillCanTeach: null,
    }
    renderWithRouter(<UserCard user={userWithoutTeachSkill} />)
    expect(screen.getByText('Не указано')).toBeInTheDocument()
  })

  it('передаёт id навыка и его автора при клике на кнопку "Подробнее"', () => {
    const onLearnMore = vi.fn()
    const user = getMockUserFromDb(0)

    renderWithRouter(
      <UserCard user={user} onLearnMore={onLearnMore} />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Подробнее' }),
    )

    expect(user.skillCanTeach).not.toBeNull()
    expect(onLearnMore).toHaveBeenCalledWith(
      user.skillCanTeach!.id,
      user.id,
    )
  })

  it('блокирует кнопку "Подробнее" без навыка "Может научить"', () => {
    const onLearnMore = vi.fn()
    const user = { ...getMockUserFromDb(0), skillCanTeach: null }

    renderWithRouter(
      <UserCard user={user} onLearnMore={onLearnMore} />,
    )

    const button = screen.getByRole('button', { name: 'Подробнее' })

    expect(button).toBeDisabled()

    fireEvent.click(button)

    expect(onLearnMore).not.toHaveBeenCalled()
  })

  it('вызывает onLike при клике на сердечко', async () => {
    const user = getMockUserFromDb(0)
    const onLike = vi.fn().mockResolvedValue(undefined)
    renderWithRouter(<UserCard user={user} onLike={onLike} />)

    const likeButton = screen.getByRole('button', { name: /поставить лайк/i })
    fireEvent.click(likeButton)

    await waitFor(() => {
      expect(onLike).toHaveBeenCalledWith(user.id, true)
    })
  })

  it('меняет состояние лайка при клике', async () => {
    const user = { ...getMockUserFromDb(0), isLiked: false }
    renderWithRouter(<UserCard user={user} />)

    const likeButton = screen.getByRole('button', { name: /поставить лайк/i })

    expect(likeButton).toHaveClass('text-gray-400')

    fireEvent.click(likeButton)

    await waitFor(() => {
      expect(likeButton).toHaveClass('text-red-500')
    })
  })
})
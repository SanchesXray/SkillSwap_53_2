import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import RegisterPage from './index'
import { checkCredentials } from '@/features/auth/model/checkCredentials'
import { registerUser, getCategories, getCities } from '@/api/userApi'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { Category, City, SafeUser } from '@/shared/types'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('@/features/auth/model/checkCredentials', () => ({
  checkCredentials: vi.fn(),
}))

vi.mock('@/api/userApi', () => ({
  registerUser: vi.fn(),
  getCategories: vi.fn(),
  getCities: vi.fn(),
}))

const EMAIL = 'aidar-dev@mail.ru'
const PASSWORD = '123456789'

const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    title: 'Программирование',
    icon: '',
    color: '',
    href: '',
    subcategories: [{ id: 'sub-1', name: 'Frontend', categoryId: 'cat-1' }],
  },
]

const CITIES: City[] = [{ id: 'city-1', name: 'Казань' }]

const REGISTERED_USER: SafeUser = {
  id: '42',
  avatarUrl: '',
  name: 'Айдар',
  location: 'Казань',
  age: '30 лет',
  gender: 'Мужской',
  skillCanTeach: null,
  images: [],
  subcategoriesWantToLearn: [],
  likeCount: 0,
  likedBy: [],
  dateRegistration: new Date().toISOString(),
  aboutMe: 'Учу верстать',
  favouriteSkills: [],
  email: EMAIL,
  birthDate: '2000-01-01',
}

const renderRegisterPage = () =>
  render(
    <MemoryRouter>
      <RegisterPage />
    </MemoryRouter>,
  )

const fillStep1 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText('Email'), EMAIL)
  await user.type(screen.getByLabelText('Пароль'), PASSWORD)
  await user.click(screen.getByRole('button', { name: 'Далее' }))
}

/** Выбирает первый доступный (не будущий) день в открытом календаре */
const pickFirstEnabledDay = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByLabelText('Дата рождения'))
  const dialog = await screen.findByRole('dialog')
  const dayButtons = within(dialog)
    .getAllByRole('button')
    .filter((button) => /^\d+$/.test(button.textContent ?? '') && !button.hasAttribute('disabled'))
  await user.click(dayButtons[0])
  await user.click(within(dialog).getByRole('button', { name: 'Выбрать' }))
}

const fillStep2 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText('Имя'), 'Айдар')
  await pickFirstEnabledDay(user)

  await user.click(screen.getByLabelText('Пол'))
  await user.click(await screen.findByRole('option', { name: 'Мужской' }))

  await user.click(screen.getByLabelText('Город'))
  await user.click(await screen.findByRole('option', { name: 'Казань' }))

  await user.click(screen.getByLabelText('Категория навыка, которому хотите научиться'))
  await user.click(await screen.findByRole('option', { name: 'Программирование' }))

  await user.click(screen.getByLabelText('Подкатегория навыка, которому хотите научиться'))
  await user.click(await screen.findByRole('option', { name: 'Frontend' }))

  await user.click(screen.getByRole('button', { name: 'Продолжить' }))
}

const fillStep3 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText('Название навыка'), 'Верстка')

  await user.click(screen.getByLabelText('Категория навыка'))
  await user.click(await screen.findByRole('option', { name: 'Программирование' }))

  await user.click(screen.getByLabelText('Подкатегория навыка'))
  await user.click(await screen.findByRole('option', { name: 'Frontend' }))

  await user.type(screen.getByLabelText('Описание'), 'Учу верстать')

  await user.click(screen.getByRole('button', { name: 'Продолжить' }))
}
describe('RegisterPage', () => {
  beforeEach(() => {
    vi.mocked(checkCredentials).mockReset()
    vi.mocked(registerUser).mockReset()
    vi.mocked(getCategories).mockReset().mockResolvedValue(CATEGORIES)
    vi.mocked(getCities).mockReset().mockResolvedValue(CITIES)
    mockNavigate.mockReset()
    localStorage.clear()
  })

  it('проходит все шаги регистрации и создаёт пользователя', async () => {
    const user = userEvent.setup()
    vi.mocked(checkCredentials).mockResolvedValue({ status: 'notFound' })
    vi.mocked(registerUser).mockResolvedValue(REGISTERED_USER)

    renderRegisterPage()

    await fillStep1(user)
    expect(await screen.findByLabelText('Имя')).toBeInTheDocument()

    await fillStep2(user)
    expect(await screen.findByLabelText('Название навыка')).toBeInTheDocument()

    await fillStep3(user)

    const submitButton = await screen.findByRole('button', { name: 'Готово' })
    await user.click(submitButton)

    await waitFor(() => expect(registerUser).toHaveBeenCalledTimes(1))
    const payload = vi.mocked(registerUser).mock.calls[0][0]
    expect(payload).toMatchObject({
      name: 'Айдар',
      email: EMAIL,
      password: PASSWORD,
      location: 'Казань',
      gender: 'male',
      skillCanTeach: { name: 'Верстка', description: 'Учу верстать' },
      wantToLearn: { categoryId: 'cat-1', subcategoryId: 'sub-1' },
    })

    expect(await screen.findByText('Ваше предложение создано')).toBeInTheDocument()

    const savedUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER) ?? 'null')
    expect(savedUser).toMatchObject({ id: '42', name: 'Айдар', email: EMAIL })

    await user.click(screen.getByRole('button', { name: 'Готово' }))
    expect(mockNavigate).toHaveBeenCalledWith('/profile')
  })

  it('логинит существующего пользователя на первом шаге вместо продолжения регистрации', async () => {
    const user = userEvent.setup()
    vi.mocked(checkCredentials).mockResolvedValue({
      status: 'authorized',
      user: { id: '1', name: 'Айдар', email: EMAIL, password: PASSWORD },
    })

    renderRegisterPage()
    await fillStep1(user)

    expect(screen.queryByLabelText('Имя')).not.toBeInTheDocument()
  })

  it('показывает ошибку неверного пароля и не переходит дальше', async () => {
    const user = userEvent.setup()
    vi.mocked(checkCredentials).mockResolvedValue({ status: 'wrongPassword' })

    renderRegisterPage()
    await fillStep1(user)

    expect(
      await screen.findByText('Неверный пароль. Проверьте и попробуйте снова.'),
    ).toBeInTheDocument()
    expect(screen.queryByLabelText('Имя')).not.toBeInTheDocument()
  })

  it('показывает ошибку сервера и не закрывает форму, если регистрация не удалась', async () => {
    const user = userEvent.setup()
    vi.mocked(checkCredentials).mockResolvedValue({ status: 'notFound' })
    vi.mocked(registerUser).mockRejectedValue(new Error('Email уже занят'))

    renderRegisterPage()

    await fillStep1(user)
    await fillStep2(user)
    await fillStep3(user)

    const submitButton = await screen.findByRole('button', { name: 'Готово' })
    await user.click(submitButton)

    expect(await screen.findByText('Email уже занят')).toBeInTheDocument()
    expect(screen.queryByText('Ваше предложение создано')).not.toBeInTheDocument()
  })
})

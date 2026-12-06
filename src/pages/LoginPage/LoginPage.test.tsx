import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LoginPage from './index'
import { checkCredentials } from '@/features/auth/model/checkCredentials'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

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

const EMAIL = 'aidar-dev@mail.ru'
const PASSWORD = '123456789'

const fillAndSubmit = (email: string, password: string) => {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: password } })
  fireEvent.click(screen.getByRole('button', { name: 'Далее' }))
}

const renderLoginPage = () =>
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  )

describe('LoginPage', () => {
  beforeEach(() => {
    vi.mocked(checkCredentials).mockReset()
    mockNavigate.mockReset()
    localStorage.clear()
  })

  it('авторизует пользователя и делает редирект при верных логине и пароле', async () => {
    vi.mocked(checkCredentials).mockResolvedValue({
      status: 'authorized',
      user: { id: '1', name: 'Айдар', email: EMAIL, password: PASSWORD },
    })

    renderLoginPage()
    fillAndSubmit(EMAIL, PASSWORD)

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true }))

    expect(checkCredentials).toHaveBeenCalledWith(EMAIL, PASSWORD)
    const savedUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER) ?? 'null')
    expect(savedUser).toMatchObject({ id: '1', name: 'Айдар', email: EMAIL })
  })

  it('показывает ошибку и не делает редирект при неверном пароле', async () => {
    vi.mocked(checkCredentials).mockResolvedValue({ status: 'wrongPassword' })

    renderLoginPage()
    fillAndSubmit(EMAIL, 'wrong-password')

    expect(
      await screen.findByText('Неверный пароль. Проверьте и попробуйте снова.'),
    ).toBeInTheDocument()

    expect(mockNavigate).not.toHaveBeenCalled()
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)).toBeNull()
  })
})

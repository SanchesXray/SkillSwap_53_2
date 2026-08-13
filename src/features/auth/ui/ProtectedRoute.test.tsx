import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { saveAuthUser } from '@/features/auth/model/authUtils'
import { ROUTES } from '@/shared/lib/constants'

function LoginStub() {
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } } | null)?.from
  return <div>Страница входа{from ? ` from:${from.pathname}` : ''}</div>
}

const renderAt = (initialPath: string) =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path={ROUTES.HOME} element={<div>Каталог</div>} />
        <Route path={ROUTES.LOGIN} element={<ProtectedRoute onlyUnAuth />}>
          <Route index element={<LoginStub />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.PROFILE} element={<div>Личный кабинет</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

describe('ProtectedRoute', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('уводит неавторизованного пользователя на страницу входа и запоминает исходный маршрут', () => {
    renderAt(ROUTES.PROFILE)

    expect(screen.getByText(`Страница входа from:${ROUTES.PROFILE}`)).toBeInTheDocument()
  })

  it('пускает авторизованного пользователя на защищённый маршрут', () => {
    saveAuthUser({ id: '1', name: 'Айдар', email: 'aidar-dev@mail.ru' })

    renderAt(ROUTES.PROFILE)

    expect(screen.getByText('Личный кабинет')).toBeInTheDocument()
  })

  it('уводит авторизованного пользователя со страницы входа', () => {
    saveAuthUser({ id: '1', name: 'Айдар', email: 'aidar-dev@mail.ru' })

    renderAt(ROUTES.LOGIN)

    expect(screen.getByText('Каталог')).toBeInTheDocument()
  })
})

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { ROUTES } from '@/shared/lib/constants'
import { Layout } from '@/app/layouts'
import { ProfileLayout } from '@/app/layouts/ProfileLayout'
import { ProtectedRoute } from '@/features/auth/ui'

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const SkillPage = lazy(() => import('@/pages/SkillPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const ErrorPage = lazy(() => import('@/pages/ServerErrorPage'))

const basename = import.meta.env.MODE === 'production' ? '/SkillSwap_53_2' : '/'

export function AppRouter() {
  return (
    <BrowserRouter basename={basename}>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.HOME} element={<CatalogPage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route path={ROUTES.SKILL} element={<SkillPage />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<ProfileLayout />}>
                <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
                <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
            <Route path={ROUTES.ERROR} element={<ErrorPage />} />
          </Route>

          <Route element={<ProtectedRoute onlyUnAuth />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

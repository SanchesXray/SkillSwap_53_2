import { ProfileNavigation } from '@/components/ProfileNavigation'
import { Outlet } from 'react-router-dom'

export function ProfileLayout() {
  return (
    <div className="flex flex-1 px-9 gap-6 pb-15">
      <ProfileNavigation />
      <Outlet />
    </div>
  )
}

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FilterBlock } from '@/components/filter-block'
import { Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Outlet />
      <FilterBlock />
      <Footer />
    </div>
  )
}

import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'

/** Каркас панели: фиксированные Sidebar + Header, прокручиваемый main (ТЗ §6.2). */
export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="px-4 pb-8 pt-20 lg:pl-72 lg:pr-6">
        <Outlet />
      </main>
    </div>
  )
}

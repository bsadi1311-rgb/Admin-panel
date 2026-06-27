import Logo from '@/components/common/Logo'
import SidebarNav from './SidebarNav'

/** Десктоп-сайдбар: фиксированный слева, тёмный (ТЗ §6.2). Скрыт на < lg. */
export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-sidebar lg:flex">
      <div className="flex h-16 items-center px-6 text-sidebar-active">
        <Logo />
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarNav />
      </div>
    </aside>
  )
}

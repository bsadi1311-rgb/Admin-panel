import { useState } from 'react'
import { Menu } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import Logo from '@/components/common/Logo'
import SidebarNav from './SidebarNav'

/** Бургер + выезжающий drawer с навигацией на < lg (ТЗ §6.2). */
export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10 lg:hidden"
          aria-label="Открыть меню"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-64 border-sidebar-border bg-sidebar p-0"
      >
        <SheetHeader className="h-16 justify-center px-6">
          <SheetTitle className="text-sidebar-active">
            <Logo asLink={false} />
          </SheetTitle>
        </SheetHeader>
        <div className="px-3 py-2">
          <SidebarNav onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

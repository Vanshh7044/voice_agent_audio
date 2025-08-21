import { Link, useRouterState } from '@tanstack/react-router'
import { cn } from '../lib/utils'
import { Banknote, LayoutDashboard, Settings, ShoppingCart, Bell, FileText } from 'lucide-react'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: Banknote },
  { to: '/stock', label: 'Stock', icon: ShoppingCart },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/alerts', label: 'Alerts', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const state = useRouterState()
  const pathname = state.location.pathname
  return (
    <div className="h-full flex flex-col p-4 gap-2">
      <div className="px-2 py-4 text-xl font-semibold">ElectroBooks</div>
      <nav className="flex-1 space-y-1">
        {nav.map((item) => {
          const active = pathname.startsWith(item.to)
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              search={undefined}
              className={cn(
                'group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition-colors',
                active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="text-xs text-muted-foreground px-2">v0.1.0</div>
    </div>
  )
}


import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Sidebar } from '../shared/Sidebar'
import { Topbar } from '../shared/Topbar'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid grid-cols-[260px_1fr]">
        <aside className="hidden md:block h-screen sticky top-0 border-r bg-card"><Sidebar /></aside>
        <main className="min-h-screen">
          <Topbar />
          <div className="p-4 md:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  ),
})


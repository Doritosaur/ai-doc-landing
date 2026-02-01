import Footer from '@/components/ui/footer'
import Navbar from '@/components/ui/navbar'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <TanStackRouterDevtools />
    </div>
  ),
})

import Footer from '@/components/ui/footer'
import Navbar from '@/components/ui/navbar'
import Section from '@/components/ui/Section'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col">
  
        <Outlet />
      </main>
      <Section>
        <Footer />
      </Section>
      <TanStackRouterDevtools />
    </div>
  ),
})
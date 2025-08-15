import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TopNav } from './top-nav'
import { LeftSidebar } from './left-sidebar'
import { CommandMenu } from './command-menu'
import { NotificationPanel } from './notification-panel'
import { GlobalSearch } from './global-search'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'

export function AppLayout() {
  useKeyboardShortcuts()
  const { sidebarCollapsed } = useAppStore()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <TopNav />
      
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <LeftSidebar />
        
        {/* Main Content */}
        <main 
          className={cn(
            "flex-1 overflow-auto transition-all duration-300",
            sidebarCollapsed ? "ml-14" : "ml-64"
          )}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Global Overlays */}
      <CommandMenu />
      <NotificationPanel />
      <GlobalSearch />
    </div>
  )
}
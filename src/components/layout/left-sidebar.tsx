import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Clock,
  Zap,
  FileText,
  Users,
  TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'

const savedViews = [
  { name: 'All Opportunities', href: '/opportunities', icon: Bookmark },
  { name: 'My Active', href: '/opportunities?view=active', icon: Zap },
  { name: 'Due Soon', href: '/opportunities?view=due-soon', icon: Clock },
]

const recentItems = [
  { name: 'TechStars Application', href: '/opportunities?highlight=1', type: 'opportunity' },
  { name: 'VC Partners Meeting', href: '/crm?meeting=1', type: 'meeting' },
  { name: 'Impact Statement', href: '/documents?view=impact-statement', type: 'document' },
]

const quickLinks = [
  { name: 'Team Contacts', href: '/crm', icon: Users },
  { name: 'Success Metrics', href: '/analytics', icon: TrendingUp },
  { name: 'Templates', href: '/ai?tab=templates', icon: FileText },
]

export function LeftSidebar() {
  const location = useLocation()
  const { sidebarCollapsed, setSidebarCollapsed } = useAppStore()

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 56 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-14 h-[calc(100vh-3.5rem)] bg-card border-r border-border z-40 overflow-hidden"
    >
      <div className="flex flex-col h-full">
        {/* Toggle Button */}
        <div className="flex justify-end p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="h-8 w-8"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-4">
          {/* Saved Views */}
          {!sidebarCollapsed && (
            <div className="mb-6">
              <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Saved Views
              </h3>
              <div className="space-y-1">
                {savedViews.map((view) => {
                  const Icon = view.icon
                  const isActive = location.pathname === view.href || 
                    location.search.includes(view.href.split('?')[1] || '')
                  
                  return (
                    <Link
                      key={view.href}
                      to={view.href}
                      className={cn(
                        "flex items-center px-2 py-2 rounded-md text-sm transition-colors",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                      )}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {view.name}
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          {sidebarCollapsed && (
            <div className="mb-6 space-y-1">
              {savedViews.map((view) => {
                const Icon = view.icon
                const isActive = location.pathname === view.href || 
                  location.search.includes(view.href.split('?')[1] || '')
                
                return (
                  <Link
                    key={view.href}
                    to={view.href}
                    className={cn(
                      "flex items-center justify-center p-2 rounded-md transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                    title={view.name}
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                )
              })}
            </div>
          )}

          <Separator className="my-4" />

          {/* Recent Items */}
          {!sidebarCollapsed && (
            <div className="mb-6">
              <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Recent
              </h3>
              <div className="space-y-1">
                {recentItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.href}
                    className="flex items-center px-2 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary mr-3" />
                    <div className="truncate">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground capitalize">{item.type}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <Separator className="my-4" />

          {/* Quick Links */}
          {!sidebarCollapsed && (
            <div>
              <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Quick Links
              </h3>
              <div className="space-y-1">
                {quickLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="flex items-center px-2 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {link.name}
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          {sidebarCollapsed && (
            <div className="space-y-1">
              {quickLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                    title={link.name}
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  )
}
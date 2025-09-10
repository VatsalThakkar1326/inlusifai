import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut,
  Palette,
  Keyboard
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/app-store'
import { useAuthStore } from '@/store/auth-store'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', shortcut: 'g d' },
  { name: 'Opportunities', href: '/opportunities', shortcut: 'g o' },
  { name: 'CRM Log', href: '/crm', shortcut: 'g c' },
  { name: 'AI Assistant', href: '/ai', shortcut: 'g a' },
  { name: 'Documents', href: '/documents', shortcut: 'g f' },
  { name: 'Analytics', href: '/analytics', shortcut: 'g n' },
  { name: 'Resources', href: '/resources', shortcut: 'g r' },
  { name: 'Invite', href: '/invite', shortcut: 'g i' },
]

export function TopNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { setGlobalSearchOpen, setNotificationsPanelOpen } = useAppStore()
  const { user, logout } = useAuthStore()
  const { toast } = useToast()

  const handleLogout = () => {
    logout()
    toast({
      title: 'Logged out successfully',
      description: 'You have been signed out of your account.',
    })
    navigate('/login')
  }

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="flex h-14 items-center px-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-2 mr-8">
          <div className="w-8 h-8 bg-gradient-brand rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">I</span>
          </div>
          <span className="font-semibold text-foreground">InclusifAI</span>
        </Link>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 flex-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href !== '/dashboard' && location.pathname.startsWith(item.href))
            
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Global Search */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setGlobalSearchOpen(true)}
            className="w-60 justify-start text-muted-foreground"
          >
            <Search className="w-4 h-4 mr-2" />
            Search...
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">/</span>
            </kbd>
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setNotificationsPanelOpen(true)}
            className="relative"
          >
            <Bell className="w-4 h-4" />
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs"
            >
              3
            </Badge>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>{user?.name || 'User'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/profile">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/shortcuts">
                  <Keyboard className="w-4 h-4 mr-2" />
                  Keyboard Shortcuts
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
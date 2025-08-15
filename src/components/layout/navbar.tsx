import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { 
  BarChart3, 
  Brain, 
  FileText, 
  FolderOpen, 
  Home, 
  Settings, 
  Target, 
  Users 
} from "lucide-react"

interface NavbarProps {
  className?: string
}

const navigation = [
  { name: "Dashboard", href: "#", icon: Home, current: true },
  { name: "Opportunities", href: "#", icon: Target, current: false },
  { name: "CRM Log", href: "#", icon: Users, current: false },
  { name: "AI Assistant", href: "#", icon: Brain, current: false },
  { name: "Documents", href: "#", icon: FolderOpen, current: false },
  { name: "Analytics", href: "#", icon: BarChart3, current: false },
]

export function Navbar({ className }: NavbarProps) {
  return (
    <nav className={cn("flex items-center justify-between p-4 border-b bg-white/50 backdrop-blur-sm", className)}>
      <div className="flex items-center space-x-8">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-brand rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm opacity-90"></div>
          </div>
          <span className="text-lg font-semibold text-foreground">InclusifAI</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-1">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.name}
                variant={item.current ? "secondary" : "ghost"}
                size="sm"
                className="text-sm"
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Button>
            )
          })}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm">
          <FileText className="w-4 h-4" />
          New Opportunity
        </Button>
        <Button variant="ghost" size="icon">
          <Settings className="w-4 h-4" />
        </Button>
        
        {/* User Profile */}
        <Card className="p-2">
          <div className="w-8 h-8 bg-gradient-trust rounded-full flex items-center justify-center">
            <span className="text-xs font-medium text-white">SF</span>
          </div>
        </Card>
      </div>
    </nav>
  )
}
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { 
  Search,
  Navigation,
  Plus,
  Clock,
  Bookmark,
  File,
  Users,
  BarChart3,
  Bot
} from 'lucide-react'
import { useAppStore } from '@/store/app-store'

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Opportunities', href: '/opportunities', icon: Bookmark },
  { name: 'CRM Log', href: '/crm', icon: Users },
  { name: 'AI Assistant', href: '/ai', icon: Bot },
  { name: 'Documents', href: '/documents', icon: File },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

const createActions = [
  { name: 'New Opportunity', action: 'create-opportunity', icon: Plus },
  { name: 'Schedule Meeting', action: 'schedule-meeting', icon: Plus },
  { name: 'Upload Document', action: 'upload-document', icon: Plus },
  { name: 'Generate Content', action: 'generate-content', icon: Plus },
]

const recentItems = [
  { name: 'TechStars Application', href: '/opportunities?highlight=1', type: 'opportunity' },
  { name: 'VC Partners Meeting', href: '/crm?meeting=1', type: 'meeting' },
  { name: 'Impact Statement', href: '/documents?view=impact-statement', type: 'document' },
]

export function CommandMenu() {
  const navigate = useNavigate()
  const { commandMenuOpen, setCommandMenuOpen } = useAppStore()
  const [search, setSearch] = useState('')

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCommandMenuOpen(!commandMenuOpen)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [commandMenuOpen, setCommandMenuOpen])

  const handleSelect = (value: string) => {
    if (value.startsWith('/')) {
      navigate(value)
    } else {
      // Handle create actions
      console.log('Action:', value)
    }
    setCommandMenuOpen(false)
    setSearch('')
  }

  return (
    <CommandDialog open={commandMenuOpen} onOpenChange={setCommandMenuOpen}>
      <Command className="rounded-lg border shadow-md">
        <CommandInput 
          placeholder="Type a command or search..." 
          value={search}
          onValueChange={setSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          <CommandGroup heading="Navigate">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <CommandItem
                  key={item.href}
                  value={item.href}
                  onSelect={handleSelect}
                  className="flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </CommandItem>
              )
            })}
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Create">
            {createActions.map((item) => {
              const Icon = item.icon
              return (
                <CommandItem
                  key={item.action}
                  value={item.action}
                  onSelect={handleSelect}
                  className="flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </CommandItem>
              )
            })}
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Recent">
            {recentItems.map((item, index) => (
              <CommandItem
                key={index}
                value={item.href}
                onSelect={handleSelect}
                className="flex items-center space-x-2"
              >
                <Clock className="w-4 h-4" />
                <span>{item.name}</span>
                <span className="text-xs text-muted-foreground ml-auto capitalize">
                  {item.type}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
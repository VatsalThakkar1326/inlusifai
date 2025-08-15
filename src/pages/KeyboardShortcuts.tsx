import { useState } from 'react'
import { Search, Command, Keyboard } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const shortcuts = [
  {
    category: 'Navigation',
    items: [
      { keys: ['g', 'd'], description: 'Go to Dashboard', action: 'Navigate to dashboard' },
      { keys: ['g', 'o'], description: 'Go to Opportunities', action: 'Navigate to opportunities' },
      { keys: ['g', 'c'], description: 'Go to CRM', action: 'Navigate to CRM' },
      { keys: ['g', 'a'], description: 'Go to AI Assistant', action: 'Navigate to AI assistant' },
      { keys: ['g', 'f'], description: 'Go to Documents', action: 'Navigate to documents' },
      { keys: ['g', 'n'], description: 'Go to Analytics', action: 'Navigate to analytics' },
    ]
  },
  {
    category: 'Search & Commands',
    items: [
      { keys: ['Ctrl', 'K'], description: 'Open command menu', action: 'Open command palette' },
      { keys: ['/'], description: 'Focus global search', action: 'Focus search input' },
      { keys: ['Escape'], description: 'Close modals/dialogs', action: 'Close open overlays' },
    ]
  },
  {
    category: 'Content Creation',
    items: [
      { keys: ['c', 'o'], description: 'Create new opportunity', action: 'Open new opportunity form' },
      { keys: ['c', 'm'], description: 'Schedule meeting', action: 'Open meeting scheduler' },
      { keys: ['c', 'd'], description: 'Upload document', action: 'Open document uploader' },
      { keys: ['c', 'a'], description: 'Generate with AI', action: 'Open AI content generator' },
    ]
  },
  {
    category: 'View Controls',
    items: [
      { keys: ['['], description: 'Collapse sidebar', action: 'Toggle sidebar collapse' },
      { keys: [']'], description: 'Expand sidebar', action: 'Toggle sidebar expand' },
      { keys: ['Ctrl', 'B'], description: 'Toggle sidebar', action: 'Toggle sidebar visibility' },
      { keys: ['Ctrl', 'Shift', 'P'], description: 'Toggle notifications', action: 'Open notifications panel' },
    ]
  },
  {
    category: 'Text Editing',
    items: [
      { keys: ['Ctrl', 'Z'], description: 'Undo', action: 'Undo last action' },
      { keys: ['Ctrl', 'Y'], description: 'Redo', action: 'Redo last action' },
      { keys: ['Ctrl', 'S'], description: 'Save', action: 'Save current document' },
      { keys: ['Ctrl', 'A'], description: 'Select all', action: 'Select all content' },
    ]
  }
]

export default function KeyboardShortcuts() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredShortcuts = shortcuts.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keys.some(key => key.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  })).filter(category => category.items.length > 0)

  const KeyboardKey = ({ keys }: { keys: string[] }) => (
    <div className="flex items-center gap-1">
      {keys.map((key, index) => (
        <div key={index} className="flex items-center">
          <Badge variant="outline" className="px-2 py-1 text-xs font-mono">
            {key}
          </Badge>
          {index < keys.length - 1 && (
            <span className="mx-1 text-muted-foreground">+</span>
          )}
        </div>
      ))}
    </div>
  )

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Keyboard className="w-8 h-8" />
          Keyboard Shortcuts
        </h1>
        <p className="text-muted-foreground">
          Learn keyboard shortcuts to navigate and use the app more efficiently
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search shortcuts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Pro Tip */}
      <Card className="mb-6 border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Command className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h3 className="font-semibold text-primary">Pro Tip</h3>
              <p className="text-sm text-muted-foreground">
                Most shortcuts work in sequence. For example, press 'g' then 'd' to go to the dashboard,
                or 'c' then 'o' to create a new opportunity.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shortcuts List */}
      <div className="space-y-6">
        {filteredShortcuts.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                No shortcuts found matching "{searchTerm}"
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredShortcuts.map((category, categoryIndex) => (
            <Card key={category.category}>
              <CardHeader>
                <CardTitle>{category.category}</CardTitle>
                <CardDescription>
                  {category.items.length} shortcut{category.items.length !== 1 ? 's' : ''} available
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.items.map((shortcut, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between py-2">
                        <div className="flex-1">
                          <div className="font-medium">{shortcut.description}</div>
                          <div className="text-sm text-muted-foreground">
                            {shortcut.action}
                          </div>
                        </div>
                        <KeyboardKey keys={shortcut.keys} />
                      </div>
                      {index < category.items.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Platform Note */}
      <Card className="mt-8">
        <CardContent className="py-4">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Note:</strong> On Mac, use Cmd instead of Ctrl for most shortcuts.
            Some shortcuts may vary depending on your browser.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
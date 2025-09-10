import { Users, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface InviteSectionToggleProps {
  activeSection: 'funders' | 'founders'
  onSectionChange: (section: 'funders' | 'founders') => void
}

export function InviteSectionToggle({ activeSection, onSectionChange }: InviteSectionToggleProps) {
  return (
    <Card className="w-fit mx-auto">
      <CardContent className="p-1">
        <div className="flex rounded-lg bg-muted p-1">
          <Button
            variant={activeSection === 'funders' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onSectionChange('funders')}
            className={cn(
              "flex items-center space-x-2 rounded-md px-4 py-2 transition-all",
              activeSection === 'funders' 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Users className="w-4 h-4" />
            <span>Invite Funders</span>
          </Button>
          <Button
            variant={activeSection === 'founders' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onSectionChange('founders')}
            className={cn(
              "flex items-center space-x-2 rounded-md px-4 py-2 transition-all",
              activeSection === 'founders' 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <UserCheck className="w-4 h-4" />
            <span>Invite Founders</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
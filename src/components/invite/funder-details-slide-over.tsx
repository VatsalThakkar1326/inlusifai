import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  X, 
  Clock, 
  Mail, 
  MessageSquare, 
  Smartphone,
  CheckCircle,
  Eye,
  UserPlus,
  Edit3,
  Save,
  ExternalLink
} from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { useToast } from '@/hooks/use-toast'
import { FunderEntry } from '@/types/invite'
import { cn } from '@/lib/utils'

interface FunderDetailsSlideOverProps {
  funder: FunderEntry | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const statusIcons = {
  invited: UserPlus,
  opened: Eye,
  signed_up: CheckCircle
}

const statusColors = {
  invited: 'bg-muted text-muted-foreground',
  opened: 'bg-warning text-warning-foreground',
  signed_up: 'bg-success text-success-foreground'
}

const sourceIcons = {
  email: Mail,
  whatsapp: MessageSquare,
  other: Smartphone
}

const timelineIcons = {
  invitation_created: UserPlus,
  email_copied: Mail,
  link_opened: Eye,
  signup_completed: CheckCircle
}

export function FunderDetailsSlideOver({ funder, open, onOpenChange }: FunderDetailsSlideOverProps) {
  const { updateFunderStatus, updateFunderNotes } = useInviteStore()
  const { updateFunderStatus: updateStatus } = useInviteQueries()
  const { toast } = useToast()
  const [isEditingNotes, setIsEditingNotes] = useState(false)
  const [notes, setNotes] = useState('')

  if (!funder) return null

  const StatusIcon = statusIcons[funder.status]
  const SourceIcon = sourceIcons[funder.source]

  const handleStatusChange = (newStatus: string) => {
    updateStatus.mutate({ id: funder.id, status: newStatus }, {
      onSuccess: () => {
        toast({
          title: "Status updated",
          description: `${funder.name}'s status has been updated to ${newStatus.replace('_', ' ')}.`
        })
      }
    })
  }

  const handleSaveNotes = () => {
    updateFunderNotes(funder.id, notes)
    setIsEditingNotes(false)
    toast({
      title: "Notes saved",
      description: "Funder notes have been updated."
    })
  }

  const formatDate = (date: Date | string) => {
    try {
      const dateObj = new Date(date)
      if (isNaN(dateObj.getTime())) {
        return 'Invalid date'
      }
      return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(dateObj)
    } catch (error) {
      return 'Invalid date'
    }
  }

  const formatRelativeTime = (date: Date | string) => {
    try {
      const now = new Date()
      const dateObj = new Date(date)
      if (isNaN(dateObj.getTime())) {
        return 'Unknown time'
      }
      const diff = now.getTime() - dateObj.getTime()
      const minutes = Math.floor(diff / 60000)
      const hours = Math.floor(minutes / 60)
      const days = Math.floor(hours / 24)

      if (days > 0) return `${days} day${days !== 1 ? 's' : ''} ago`
      if (hours > 0) return `${hours} hour${hours !== 1 ? 's' : ''} ago`
      if (minutes > 0) return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`
      return 'Just now'
    } catch (error) {
      return 'Unknown time'
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-brand rounded-full flex items-center justify-center text-white font-semibold">
              {funder.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div>{funder.name}</div>
              <div className="text-sm text-muted-foreground font-normal">
                {funder.email}
              </div>
            </div>
          </SheetTitle>
          <SheetDescription>
            Funder details and engagement history
          </SheetDescription>
        </SheetHeader>

        <div className="py-6 space-y-6">
          {/* Status and Source */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select 
                value={funder.status} 
                onValueChange={handleStatusChange}
                disabled={updateStatus.isPending}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="invited">Invited</SelectItem>
                  <SelectItem value="opened">Opened</SelectItem>
                  <SelectItem value="signed_up">Signed Up</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Source</Label>
              <div className="flex items-center space-x-2 p-2 border rounded-md bg-muted/30">
                <SourceIcon className="w-4 h-4 text-muted-foreground" />
                <span className="capitalize text-sm">{funder.source}</span>
              </div>
            </div>
          </div>

          {/* Key Dates */}
          <div className="space-y-3">
            <Label>Key Information</Label>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Invited</span>
                <span>{formatDate(funder.invitedAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Activity</span>
                <span>{formatRelativeTime(funder.lastActivity)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Notes Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Notes</Label>
              {!isEditingNotes ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setNotes(funder.notes)
                    setIsEditingNotes(true)
                  }}
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingNotes(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSaveNotes}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </div>
              )}
            </div>
            
            {isEditingNotes ? (
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about this funder..."
                rows={4}
              />
            ) : (
              <div className="p-3 border rounded-md bg-muted/30 min-h-[100px]">
                {funder.notes ? (
                  <p className="text-sm whitespace-pre-wrap">{funder.notes}</p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No notes added yet. Click Edit to add notes.
                  </p>
                )}
              </div>
            )}
          </div>

          <Separator />

          {/* Timeline */}
          <div className="space-y-3">
            <Label>Activity Timeline</Label>
            <div className="space-y-3">
              {funder.timeline.map((event, index) => {
                const Icon = timelineIcons[event.type] || Clock
                const isLast = index === funder.timeline.length - 1
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative flex items-start space-x-3"
                  >
                    {/* Timeline line */}
                    {!isLast && (
                      <div className="absolute left-4 top-8 w-px h-8 bg-border" />
                    )}
                    
                    {/* Event icon */}
                    <div className="w-8 h-8 rounded-full bg-background border-2 border-border flex items-center justify-center">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    
                    {/* Event details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(event.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-4 border-t border-border">
            <Button variant="outline" className="w-full">
              <Mail className="w-4 h-4 mr-2" />
              Send Follow-up Email
            </Button>
            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Investor Profile
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
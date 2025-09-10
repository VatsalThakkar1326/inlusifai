import { useState } from 'react'
import { Copy, RefreshCw, ExternalLink, Calendar, Clock, Users, UserCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LinkRegenerateModal } from '../link-regenerate-modal'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { cn } from '@/lib/utils'

export function FoundersLinkCard() {
  const { foundersInviteLink } = useInviteStore()
  const { copyToClipboard, regenerateFoundersLink } = useInviteQueries()
  const [showRegenerateModal, setShowRegenerateModal] = useState(false)

  const handleCopyLink = () => {
    if (foundersInviteLink) {
      copyToClipboard.mutate(foundersInviteLink.url)
    }
  }

  const handleRegenerate = () => {
    regenerateFoundersLink.mutate()
    setShowRegenerateModal(false)
  }

  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return 'Never'
    
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date
      if (isNaN(dateObj.getTime())) return 'Invalid date'
      
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(dateObj)
    } catch (error) {
      return 'Invalid date'
    }
  }

  const isExpired = foundersInviteLink?.expiresAt && new Date() > new Date(foundersInviteLink.expiresAt)

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <UserCheck className="w-5 h-5" />
            <span>Founders Invite Link</span>
            <Badge variant={isExpired ? 'destructive' : 'secondary'} className="ml-auto">
              {isExpired ? 'Expired' : 'Active'}
            </Badge>
          </CardTitle>
          <CardDescription>
            Share this link with potential co-founders to join your startup
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Link Input */}
          <div className="space-y-2">
            <Label>Invite Link</Label>
            <div className="flex space-x-2">
              <Input
                value={foundersInviteLink?.url || ''}
                readOnly
                placeholder="Generate a link to get started..."
                className={cn(
                  "flex-1",
                  isExpired && "text-muted-foreground"
                )}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyLink}
                disabled={!foundersInviteLink || copyToClipboard.isPending}
                title="Copy link"
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => window.open(foundersInviteLink?.url, '_blank')}
                disabled={!foundersInviteLink || isExpired}
                title="Open link"
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Link Stats */}
          {foundersInviteLink && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Created</span>
                </div>
                <div className="font-medium">
                  {formatDate(foundersInviteLink.createdAt)}
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Expires</span>
                </div>
                <div className={cn(
                  "font-medium",
                  isExpired && "text-destructive"
                )}>
                  {formatDate(foundersInviteLink.expiresAt)}
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Button
              variant="default"
              onClick={handleCopyLink}
              disabled={!foundersInviteLink || copyToClipboard.isPending}
              className="flex-1"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copyToClipboard.isPending ? 'Copying...' : 'Copy Link'}
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowRegenerateModal(true)}
              disabled={regenerateFoundersLink.isPending}
              className="flex-1"
            >
              <RefreshCw className={cn(
                "w-4 h-4 mr-2",
                regenerateFoundersLink.isPending && "animate-spin"
              )} />
              Regenerate
            </Button>
          </div>

          {/* Warning for expired links */}
          {isExpired && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive">
                This link has expired. Regenerate it to share with founders.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <LinkRegenerateModal
        open={showRegenerateModal}
        onOpenChange={setShowRegenerateModal}
      />
    </>
  )
}
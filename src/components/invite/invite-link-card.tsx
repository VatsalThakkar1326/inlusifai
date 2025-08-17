import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Copy, 
  RotateCcw, 
  ExternalLink, 
  Check,
  Calendar,
  Shield
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { LinkRegenerateModal } from './link-regenerate-modal'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { useToast } from '@/hooks/use-toast'

export function InviteLinkCard() {
  const { inviteLink } = useInviteStore()
  const { createLink, copyToClipboard, updateLinkSettings } = useInviteQueries()
  const { toast } = useToast()
  const [showRegenerateModal, setShowRegenerateModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    if (!inviteLink) return
    
    try {
      await copyToClipboard.mutateAsync(inviteLink.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      
      // Confetti effect
      toast({
        title: "Link copied!",
        description: "Your invite link has been copied to clipboard.",
      })
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy link to clipboard.",
        variant: "destructive"
      })
    }
  }

  const handleCreateLink = () => {
    createLink.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: "Invite link created!",
          description: "Your shareable invite link is ready to use.",
        })
      }
    })
  }

  const handleExpiryChange = (value: string) => {
    let expiresAt: Date | null = null
    
    if (value === '7d') {
      expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    } else if (value === '30d') {
      expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }
    
    updateLinkSettings.mutate({ expiresAt })
  }

  const handleVerificationToggle = (checked: boolean) => {
    updateLinkSettings.mutate({ requireEmailVerification: checked })
  }

  const getExpiryValue = () => {
    if (!inviteLink?.expiresAt) return 'none'
    
    try {
      const expiryDate = new Date(inviteLink.expiresAt)
      if (isNaN(expiryDate.getTime())) return 'none'
      const diff = expiryDate.getTime() - Date.now()
      const days = Math.ceil(diff / (24 * 60 * 60 * 1000))
      
      if (days <= 7) return '7d'
      if (days <= 30) return '30d'
      return 'custom'
    } catch (error) {
      return 'none'
    }
  }

  // Show skeleton on first load
  if (!inviteLink && createLink.isPending) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span>Shareable Invite Link</span>
          </CardTitle>
          <CardDescription>
            Create and manage your investor invite link
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <div className="flex space-x-2">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show create link prompt if no link exists
  if (!inviteLink) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span>Shareable Invite Link</span>
          </CardTitle>
          <CardDescription>
            Create a shareable link to invite funders to your startup
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={handleCreateLink}
            disabled={createLink.isPending}
            className="w-full bg-gradient-brand text-primary-foreground hover:shadow-brand"
          >
            {createLink.isPending ? "Creating..." : "Create Invite Link"}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span>Shareable Invite Link</span>
          </CardTitle>
          <CardDescription>
            Share this link with potential funders to give them access to your startup profile
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Link Display and Actions */}
          <div className="space-y-3">
            <Label htmlFor="invite-url">Invite URL</Label>
            <div className="flex space-x-2">
              <Input
                id="invite-url"
                value={inviteLink.url}
                readOnly
                className="flex-1 font-mono text-sm"
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={handleCopyLink}
                    disabled={copyToClipboard.isPending}
                    className="bg-gradient-brand text-primary-foreground hover:shadow-brand"
                  >
                    {copied ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      >
                        <Check className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {copied ? "Copied!" : "Copy link"}
                </TooltipContent>
              </Tooltip>
              <Button
                variant="outline"
                onClick={() => setShowRegenerateModal(true)}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(inviteLink.url, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{inviteLink.clickCount} clicks • {inviteLink.signupCount} signups</span>
              <span>Created {(() => {
                try {
                  const date = new Date(inviteLink.createdAt)
                  return isNaN(date.getTime()) ? 'Unknown' : date.toLocaleDateString()
                } catch {
                  return 'Unknown'
                }
              })()}</span>
            </div>
          </div>

          {/* Link Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
            {/* Expiry Settings */}
            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Link Expiry</span>
              </Label>
              <Select 
                value={getExpiryValue()} 
                onValueChange={handleExpiryChange}
                disabled={updateLinkSettings.isPending}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Never expires</SelectItem>
                  <SelectItem value="7d">7 days</SelectItem>
                  <SelectItem value="30d">30 days</SelectItem>
                  <SelectItem value="custom">Custom date</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email Verification */}
            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Email Verification</span>
              </Label>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={inviteLink.requireEmailVerification}
                  onCheckedChange={handleVerificationToggle}
                  disabled={updateLinkSettings.isPending}
                />
                <span className="text-sm text-muted-foreground">
                  Require email verification
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <LinkRegenerateModal
        open={showRegenerateModal}
        onOpenChange={setShowRegenerateModal}
      />
    </>
  )
}
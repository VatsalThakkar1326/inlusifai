import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { InviteLinkCard } from '@/components/invite/invite-link-card'
import { EmailComposerCard } from '@/components/invite/email-composer-card'
import { BadgesCard } from '@/components/invite/badges-card'
import { InviteLogCard } from '@/components/invite/invite-log-card'
import { Button } from '@/components/ui/button'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { Copy, Mail, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Invite() {
  const { inviteLink, emailTemplate } = useInviteStore()
  const { initializeData, copyToClipboard } = useInviteQueries()

  // Initialize data on first load
  useEffect(() => {
    initializeData.mutate()
  }, [])

  const handleQuickCopyLink = () => {
    if (inviteLink) {
      copyToClipboard.mutate(inviteLink.url)
    }
  }

  const handleQuickCopyEmail = () => {
    // This would resolve tokens and copy the full email
    const resolvedEmail = `Subject: ${emailTemplate.subject}\n\n${emailTemplate.message}`
    copyToClipboard.mutate(resolvedEmail)
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Invite Funders
            </h1>
            <p className="text-muted-foreground mt-2">
              Generate shareable links, compose personalized outreach emails, and track your investor network growth.
            </p>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Invite Link & Email Composer */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <InviteLinkCard />
            <EmailComposerCard />
          </motion.div>

          {/* Right Column - Badges & Invite Log */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <BadgesCard />
            <InviteLogCard />
          </motion.div>
        </div>

        {/* Mobile Sticky Footer */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border p-4">
          <div className="flex items-center justify-center space-x-3 max-w-md mx-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handleQuickCopyLink}
              disabled={!inviteLink || copyToClipboard.isPending}
              className="flex-1"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleQuickCopyEmail}
              disabled={copyToClipboard.isPending}
              className="flex-1"
            >
              <Mail className="w-4 h-4 mr-2" />
              Copy Email
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="flex-1"
            >
              <a href="#invite-log">
                <Activity className="w-4 h-4 mr-2" />
                View Log
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom padding for mobile sticky footer */}
        <div className="lg:hidden h-20" />
      </div>
    </div>
  )
}
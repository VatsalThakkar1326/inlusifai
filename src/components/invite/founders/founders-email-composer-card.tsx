import { useState } from 'react'
import { Mail, Copy, Send, Eye, EyeOff, Wand2, UserCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { resolveTokens } from '@/utils/token-resolver'
import { cn } from '@/lib/utils'

export function FoundersEmailComposerCard() {
  const { foundersEmailTemplate, updateFoundersEmailTemplate } = useInviteStore()
  const { copyToClipboard } = useInviteQueries()
  const [previewMode, setPreviewMode] = useState(false)
  const [recipientEmail, setRecipientEmail] = useState('')

  const handleFieldChange = (field: string, value: string) => {
    updateFoundersEmailTemplate({ [field]: value })
  }

  const resolvedSubject = resolveTokens(foundersEmailTemplate.subject, {
    recipientEmail,
    recipientName: recipientEmail.split('@')[0] || 'there'
  })

  const resolvedMessage = resolveTokens(foundersEmailTemplate.message, {
    recipientEmail,
    recipientName: recipientEmail.split('@')[0] || 'there'
  })

  const handleCopyEmail = () => {
    const fullEmail = `Subject: ${resolvedSubject}\n\n${resolvedMessage}`
    copyToClipboard.mutate(fullEmail)
  }

  const handleSendEmail = () => {
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(resolvedMessage)}`
    window.location.href = mailtoUrl
  }

  const availableTokens = [
    { token: '{{recipientName}}', description: 'Recipient\'s name (derived from email)' },
    { token: '{{recipientEmail}}', description: 'Recipient\'s email address' },
    { token: '{{companyName}}', description: 'Your company name' },
    { token: '{{inviteLink}}', description: 'Personalized invite link' }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <UserCheck className="w-5 h-5" />
            <span>Founders Email Composer</span>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-xs">
              Template
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
            >
              {previewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {previewMode ? 'Edit' : 'Preview'}
            </Button>
          </div>
        </CardTitle>
        <CardDescription>
          Compose personalized outreach emails for potential co-founders
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!previewMode ? (
          <>
            {/* Template Editor */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject Line</Label>
                <Input
                  id="subject"
                  value={foundersEmailTemplate.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder="Join us as a co-founder at {{companyName}}"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Email Message</Label>
                <Textarea
                  id="message"
                  value={foundersEmailTemplate.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Hi {{recipientName}},

I hope this email finds you well. I'm reaching out because I believe you'd be an excellent co-founder for our startup.

We're building something exciting and would love to have you join our founding team. You can learn more and express your interest here: {{inviteLink}}

Looking forward to hearing from you!

Best regards,
[Your Name]"
                  rows={8}
                  className="resize-none"
                />
              </div>

              {/* Available Tokens */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Available Tokens</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {availableTokens.map((token) => (
                    <div 
                      key={token.token}
                      className="flex items-center justify-between p-2 bg-muted rounded text-xs cursor-pointer hover:bg-muted/80"
                      onClick={() => navigator.clipboard?.writeText(token.token)}
                      title={`Click to copy: ${token.description}`}
                    >
                      <code className="font-mono text-primary">{token.token}</code>
                      <Wand2 className="w-3 h-3 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Preview Mode */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="preview-email">Preview For Email</Label>
                <Input
                  id="preview-email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="founder@example.com"
                  type="email"
                />
              </div>

              <div className="space-y-2">
                <Label>Subject Preview</Label>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">{resolvedSubject}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Message Preview</Label>
                <div className="p-3 bg-muted rounded-lg max-h-48 overflow-y-auto">
                  <pre className="text-sm whitespace-pre-wrap font-sans">
                    {resolvedMessage}
                  </pre>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
          <Button
            variant="default"
            onClick={handleCopyEmail}
            disabled={copyToClipboard.isPending}
            className="flex-1"
          >
            <Copy className="w-4 h-4 mr-2" />
            {copyToClipboard.isPending ? 'Copying...' : 'Copy Email'}
          </Button>
          {previewMode && recipientEmail && (
            <Button
              variant="outline"
              onClick={handleSendEmail}
              className="flex-1"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Email
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
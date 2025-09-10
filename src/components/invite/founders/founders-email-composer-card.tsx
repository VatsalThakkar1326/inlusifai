import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Copy, 
  RefreshCw,
  Eye,
  Type
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useInviteStore } from '@/store/invite-store'
import { useInviteQueries } from '@/hooks/use-invite-queries'
import { useToast } from '@/hooks/use-toast'
import { emailTemplates, defaultTokenValues } from '@/data/email-templates'
import { resolveTokens } from '@/utils/token-resolver'

const tonePresets = [
  { id: 'concise', label: 'Concise', description: 'Brief and to the point' },
  { id: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
  { id: 'formal', label: 'Formal', description: 'Professional and structured' }
] as const

export function FoundersEmailComposerCard() {
  const { foundersEmailTemplate, updateFoundersEmailTemplate, foundersInviteLink } = useInviteStore()
  const { copyToClipboard } = useInviteQueries()
  const { toast } = useToast()
  const [showPreview, setShowPreview] = useState(false)

  const tokenValues = {
    ...defaultTokenValues,
    InviteLink: foundersInviteLink?.url || '[Invite link will appear here]'
  }

  const resolvedSubject = resolveTokens(foundersEmailTemplate.subject, tokenValues)
  const resolvedMessage = resolveTokens(foundersEmailTemplate.message, tokenValues)

  const handleToneChange = (tone: 'concise' | 'friendly' | 'formal') => {
    const template = emailTemplates[tone]
    updateFoundersEmailTemplate({
      ...template,
      fromName: foundersEmailTemplate.fromName
    })
  }

  const handleCopyEmail = async () => {
    const fullEmail = `Subject: ${resolvedSubject}\n\nFrom: ${foundersEmailTemplate.fromName}\n\n${resolvedMessage}`
    
    try {
      await copyToClipboard.mutateAsync(fullEmail)
      toast({
        title: "Email copied!",
        description: "Your email message has been copied to clipboard. Paste into Gmail/Outlook.",
      })
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy email to clipboard.",
        variant: "destructive"
      })
    }
  }

  const handleReset = () => {
    const defaultTemplate = emailTemplates.friendly
    updateFoundersEmailTemplate({
      ...defaultTemplate,
      fromName: foundersEmailTemplate.fromName
    })
    toast({
      title: "Template reset",
      description: "Email template has been reset to default."
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Mail className="w-5 h-5" />
          <span>Pre-Filled Email Message</span>
        </CardTitle>
        <CardDescription>
          Share this message with founders—personalize before sending
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Tone Presets */}
        <div className="space-y-3">
          <Label className="flex items-center space-x-2">
            <Type className="w-4 h-4" />
            <span>Tone Presets</span>
          </Label>
          <div className="flex flex-wrap gap-2">
            {tonePresets.map((preset) => (
              <Tooltip key={preset.id}>
                <TooltipTrigger asChild>
                  <Badge
                    variant={foundersEmailTemplate.tone === preset.id ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10"
                    onClick={() => handleToneChange(preset.id)}
                  >
                    {preset.label}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  {preset.description}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        <Separator />

        {/* Email Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* From Name */}
          <div className="space-y-2">
            <Label htmlFor="from-name">From Name</Label>
            <Input
              id="from-name"
              value={foundersEmailTemplate.fromName}
              onChange={(e) => updateFoundersEmailTemplate({ fromName: e.target.value })}
              placeholder="Your name"
            />
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">Subject Line</Label>
            <Input
              id="subject"
              value={foundersEmailTemplate.subject}
              onChange={(e) => updateFoundersEmailTemplate({ subject: e.target.value })}
              placeholder="Email subject"
            />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            value={foundersEmailTemplate.message}
            onChange={(e) => updateFoundersEmailTemplate({ message: e.target.value })}
            placeholder="Your email message..."
            rows={8}
            className="resize-none"
          />
        </div>

        {/* Token Help */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-sm">Available Tokens:</h4>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.keys(tokenValues).map((token) => (
              <code key={token} className="bg-background px-2 py-1 rounded border">
                {`{${token}}`}
              </code>
            ))}
          </div>
        </div>

        {/* Preview Toggle */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>{showPreview ? 'Hide' : 'Show'} Preview</span>
          </Button>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={handleReset}
              size="sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset to Default
            </Button>
            <Button
              onClick={handleCopyEmail}
              disabled={copyToClipboard.isPending}
              className="bg-gradient-brand text-primary-foreground hover:shadow-brand"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Email
            </Button>
          </div>
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border rounded-lg p-4 bg-background"
          >
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-muted-foreground">From:</span>
                <span className="ml-2">{foundersEmailTemplate.fromName}</span>
              </div>
              <div>
                <span className="text-sm font-medium text-muted-foreground">Subject:</span>
                <span className="ml-2">{resolvedSubject}</span>
              </div>
              <Separator />
              <div className="whitespace-pre-wrap text-sm">
                {resolvedMessage}
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
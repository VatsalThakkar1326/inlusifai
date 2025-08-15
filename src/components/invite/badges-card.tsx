import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Award, 
  Trophy,
  Star,
  Crown,
  Info,
  ExternalLink
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useInviteStore } from '@/store/invite-store'
import { useBadgeProgress } from '@/hooks/use-badge-progress'

const badgeIcons = {
  '🌟': Star,
  '🤝': Award,
  '🚀': Trophy,
  '👑': Crown
}

export function BadgesCard() {
  const { badges } = useInviteStore()
  const { signupCount, progressToNext, getProgressTooltip, nextBadge } = useBadgeProgress()
  const [showRewardsModal, setShowRewardsModal] = useState(false)

  const achievedBadges = badges.filter(b => b.isAchieved)
  const nextUnachievedBadge = badges.find(b => !b.isAchieved)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Trophy className="w-5 h-5" />
          <span>Badges & Rewards</span>
        </CardTitle>
        <CardDescription>
          With more badges comes more rewards
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Overview */}
        <div className="text-center space-y-2">
          <div className="text-2xl font-bold text-foreground">
            {signupCount} {signupCount === 1 ? 'Signup' : 'Signups'}
          </div>
          <div className="text-sm text-muted-foreground">
            {achievedBadges.length} of {badges.length} badges earned
          </div>
        </div>

        {/* Progress to Next Badge */}
        {nextUnachievedBadge && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                Progress to {nextUnachievedBadge.name}
              </span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  {getProgressTooltip(nextUnachievedBadge)}
                </TooltipContent>
              </Tooltip>
            </div>
            <Progress value={progressToNext} className="h-2" />
            <div className="text-xs text-muted-foreground text-center">
              {signupCount} / {nextUnachievedBadge.requirement} signups
            </div>
          </div>
        )}

        {/* Badge Grid */}
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge, index) => {
            const IconComponent = badgeIcons[badge.icon as keyof typeof badgeIcons] || Star
            
            return (
              <Tooltip key={badge.id}>
                <TooltipTrigger asChild>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`
                      relative p-4 rounded-lg border-2 transition-all cursor-pointer
                      ${badge.isAchieved 
                        ? 'border-primary bg-primary/5 shadow-sm' 
                        : 'border-muted bg-muted/20'
                      }
                    `}
                  >
                    <div className="text-center space-y-2">
                      <div className={`
                        mx-auto w-8 h-8 rounded-full flex items-center justify-center
                        ${badge.isAchieved ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                      `}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-xs">{badge.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {badge.requirement} signup{badge.requirement !== 1 ? 's' : ''}
                        </div>
                      </div>
                      {badge.isAchieved && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <Badge variant="default" className="text-xs">
                            Achieved!
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="max-w-xs space-y-1">
                    <div className="font-medium">{badge.name}</div>
                    <div className="text-xs text-muted-foreground">{badge.description}</div>
                    <div className="text-xs">
                      <strong>Reward:</strong> {badge.reward}
                    </div>
                    <div className="text-xs">
                      {getProgressTooltip(badge)}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            )
          })}
        </div>

        {/* View All Rewards Button */}
        <Dialog open={showRewardsModal} onOpenChange={setShowRewardsModal}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              View All Rewards
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Badge Rewards & Benefits</DialogTitle>
              <DialogDescription>
                Unlock exclusive benefits as you grow your investor network
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {badges.map((badge) => {
                const IconComponent = badgeIcons[badge.icon as keyof typeof badgeIcons] || Star
                
                return (
                  <div 
                    key={badge.id}
                    className={`
                      p-4 rounded-lg border
                      ${badge.isAchieved ? 'border-primary bg-primary/5' : 'border-border'}
                    `}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center
                        ${badge.isAchieved ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                      `}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{badge.name}</h3>
                          {badge.isAchieved && (
                            <Badge variant="default">Achieved</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {badge.description}
                        </p>
                        <div className="text-sm">
                          <strong>Requirement:</strong> {badge.requirement} investor signup{badge.requirement !== 1 ? 's' : ''}
                        </div>
                        <div className="text-sm">
                          <strong>Reward:</strong> {badge.reward}
                        </div>
                        {!badge.isAchieved && (
                          <div className="text-xs text-muted-foreground mt-2">
                            Progress: {badge.progress}/{badge.requirement}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
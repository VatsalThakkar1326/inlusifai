import { useMemo } from 'react'
import { useInviteStore } from '@/store/invite-store'

export function useBadgeProgress() {
  const { funders, badges } = useInviteStore()

  const progress = useMemo(() => {
    const signupCount = funders.filter(f => f.status === 'signed_up').length
    const totalInvited = funders.length
    const conversionRate = totalInvited > 0 ? (signupCount / totalInvited) * 100 : 0

    return {
      signupCount,
      totalInvited,
      conversionRate: Math.round(conversionRate * 100) / 100,
      currentBadge: badges.find(b => b.isAchieved) || badges[0],
      nextBadge: badges.find(b => !b.isAchieved),
      progressToNext: badges.find(b => !b.isAchieved) 
        ? Math.min((signupCount / badges.find(b => !b.isAchieved)!.requirement) * 100, 100)
        : 100
    }
  }, [funders, badges])

  const getProgressTooltip = (badge: any) => {
    const signupCount = funders.filter(f => f.status === 'signed_up').length
    const remaining = Math.max(0, badge.requirement - signupCount)
    
    if (badge.isAchieved) {
      return `✅ Achieved! ${signupCount}/${badge.requirement} signups`
    }
    
    return `${signupCount}/${badge.requirement} signups (${remaining} more needed)`
  }

  return {
    ...progress,
    getProgressTooltip
  }
}
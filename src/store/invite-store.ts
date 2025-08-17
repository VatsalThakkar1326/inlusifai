import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { InviteLink, EmailTemplate, FunderEntry, Badge, InviteFilters } from '@/types/invite'

interface InviteState {
  // Core state
  inviteLink: InviteLink | null
  emailTemplate: EmailTemplate
  funders: FunderEntry[]
  badges: Badge[]
  
  // UI state
  filters: InviteFilters
  selectedFunderIds: string[]
  
  // Actions
  createInviteLink: () => void
  regenerateInviteLink: () => void
  updateLinkSettings: (settings: Partial<Pick<InviteLink, 'expiresAt' | 'requireEmailVerification'>>) => void
  updateEmailTemplate: (template: Partial<EmailTemplate>) => void
  addFunder: (funder: Omit<FunderEntry, 'id' | 'invitedAt' | 'lastActivity' | 'timeline'>) => void
  updateFunderStatus: (id: string, status: FunderEntry['status']) => void
  updateFunderNotes: (id: string, notes: string) => void
  setFilters: (filters: Partial<InviteFilters>) => void
  setSelectedFunderIds: (ids: string[]) => void
  updateBadgeProgress: () => void
}

const defaultEmailTemplate: EmailTemplate = {
  fromName: 'Sarah Johnson',
  subject: 'Exciting funding opportunity from {StartupName}',
  message: `Hi there!

I'm {FounderName}, founder of {StartupName}. I wanted to share an exciting funding opportunity with you.

{ShortPitch}

You can learn more and explore investment opportunities here: {InviteLink}

I'd love to discuss how we can work together to make an impact.

Best regards,
{FounderName}`,
  tone: 'friendly'
}

const defaultFilters: InviteFilters = {
  search: '',
  status: [],
  dateRange: { from: null, to: null },
  source: []
}

// Helper functions for date serialization
const deserializeDates = (obj: any): any => {
  if (obj === null || obj === undefined) return obj
  
  if (typeof obj === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(obj)) {
    return new Date(obj)
  }
  
  if (Array.isArray(obj)) {
    return obj.map(deserializeDates)
  }
  
  if (typeof obj === 'object') {
    const result: any = {}
    for (const key in obj) {
      if (key === 'createdAt' || key === 'updatedAt' || key === 'expiresAt' || 
          key === 'invitedAt' || key === 'lastActivity' || key === 'timestamp' || 
          key === 'from' || key === 'to') {
        result[key] = obj[key] ? new Date(obj[key]) : obj[key]
      } else {
        result[key] = deserializeDates(obj[key])
      }
    }
    return result
  }
  
  return obj
}

export const useInviteStore = create<InviteState>()(
  persist(
    (set, get) => ({
      // Initial state
      inviteLink: null,
      emailTemplate: defaultEmailTemplate,
      funders: [],
      badges: [],
      filters: defaultFilters,
      selectedFunderIds: [],

      // Actions
      createInviteLink: () => {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase()
        const newLink: InviteLink = {
          id: crypto.randomUUID(),
          url: `https://inclusifai.app/join/${code}`,
          code,
          isActive: true,
          expiresAt: null,
          requireEmailVerification: false,
          createdAt: new Date(),
          updatedAt: new Date(),
          clickCount: 0,
          signupCount: 0
        }
        set({ inviteLink: newLink })
      },

      regenerateInviteLink: () => {
        const currentLink = get().inviteLink
        if (currentLink) {
          const code = Math.random().toString(36).substring(2, 8).toUpperCase()
          const newLink: InviteLink = {
            ...currentLink,
            url: `https://inclusifai.app/join/${code}`,
            code,
            updatedAt: new Date(),
            clickCount: 0
          }
          set({ inviteLink: newLink })
        }
      },

      updateLinkSettings: (settings) => {
        const currentLink = get().inviteLink
        if (currentLink) {
          set({
            inviteLink: {
              ...currentLink,
              ...settings,
              updatedAt: new Date()
            }
          })
        }
      },

      updateEmailTemplate: (template) => {
        set({
          emailTemplate: { ...get().emailTemplate, ...template }
        })
      },

      addFunder: (funderData) => {
        const newFunder: FunderEntry = {
          ...funderData,
          id: crypto.randomUUID(),
          invitedAt: new Date(),
          lastActivity: new Date(),
          timeline: [{
            id: crypto.randomUUID(),
            type: 'invitation_created',
            description: 'Funder invitation created',
            timestamp: new Date()
          }]
        }
        set({ funders: [...get().funders, newFunder] })
      },

      updateFunderStatus: (id, status) => {
        const funders = get().funders.map(funder => {
          if (funder.id === id) {
            const newEvent = {
              id: crypto.randomUUID(),
              type: status === 'opened' ? 'link_opened' as const : 
                    status === 'signed_up' ? 'signup_completed' as const : 
                    'invitation_created' as const,
              description: `Status changed to ${status}`,
              timestamp: new Date()
            }
            return {
              ...funder,
              status,
              lastActivity: new Date(),
              timeline: [...funder.timeline, newEvent]
            }
          }
          return funder
        })
        set({ funders })
        get().updateBadgeProgress()
      },

      updateFunderNotes: (id, notes) => {
        const funders = get().funders.map(funder =>
          funder.id === id ? { ...funder, notes } : funder
        )
        set({ funders })
      },

      setFilters: (newFilters) => {
        set({ filters: { ...get().filters, ...newFilters } })
      },

      setSelectedFunderIds: (ids) => {
        set({ selectedFunderIds: ids })
      },

      updateBadgeProgress: () => {
        const funders = get().funders
        const signupCount = funders.filter(f => f.status === 'signed_up').length
        
        const updatedBadges = get().badges.map(badge => ({
          ...badge,
          progress: Math.min(signupCount, badge.requirement),
          isAchieved: signupCount >= badge.requirement
        }))
        
        set({ badges: updatedBadges })
      }
    }),
    {
      name: 'invite-store',
      partialize: (state) => ({
        inviteLink: state.inviteLink,
        emailTemplate: state.emailTemplate,
        funders: state.funders,
        badges: state.badges
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Deserialize dates when rehydrating from localStorage
          if (state.inviteLink) {
            state.inviteLink = deserializeDates(state.inviteLink)
          }
          if (state.funders) {
            state.funders = state.funders.map(deserializeDates)
          }
        }
      }
    }
  )
)
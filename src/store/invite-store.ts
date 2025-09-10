import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { InviteLink, EmailTemplate, FunderEntry, FounderEntry, Badge, InviteFilters } from '@/types/invite'

interface InviteState {
  // Core state - Funders
  inviteLink: InviteLink | null
  emailTemplate: EmailTemplate
  funders: FunderEntry[]
  badges: Badge[]
  
  // Core state - Founders
  foundersInviteLink: InviteLink | null
  foundersEmailTemplate: EmailTemplate
  founders: FounderEntry[]
  
  // UI state
  filters: InviteFilters
  selectedFunderIds: string[]
  foundersFilters: InviteFilters
  selectedFounderIds: string[]
  
  // Actions - Funders
  createInviteLink: () => void
  regenerateInviteLink: () => void
  updateLinkSettings: (settings: Partial<Pick<InviteLink, 'expiresAt' | 'requireEmailVerification'>>) => void
  updateEmailTemplate: (template: Partial<EmailTemplate>) => void
  addFunder: (funder: Omit<FunderEntry, 'id' | 'invitedAt' | 'lastActivity' | 'timeline'>) => void
  updateFunderStatus: (id: string, status: FunderEntry['status']) => void
  updateFunderNotes: (id: string, notes: string) => void
  setFilters: (filters: Partial<InviteFilters>) => void
  setSelectedFunderIds: (ids: string[]) => void
  
  // Actions - Founders
  createFoundersInviteLink: () => void
  regenerateFoundersInviteLink: () => void
  updateFoundersLinkSettings: (settings: Partial<Pick<InviteLink, 'expiresAt' | 'requireEmailVerification'>>) => void
  updateFoundersEmailTemplate: (template: Partial<EmailTemplate>) => void
  addFounder: (founder: Omit<FounderEntry, 'id' | 'invitedAt' | 'lastActivity' | 'timeline'>) => void
  updateFounderStatus: (id: string, status: FounderEntry['status']) => void
  updateFounderNotes: (id: string, notes: string) => void
  setFoundersFilters: (filters: Partial<InviteFilters>) => void
  setSelectedFounderIds: (ids: string[]) => void
  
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

const defaultFoundersEmailTemplate: EmailTemplate = {
  fromName: 'Sarah Johnson',
  subject: 'Join us as a co-founder at {{companyName}}',
  message: `Hi {{recipientName}},

I hope this email finds you well. I'm reaching out because I believe you'd be an excellent co-founder for our startup.

We're building something exciting and would love to have you join our founding team. You can learn more and express your interest here: {{inviteLink}}

Looking forward to hearing from you!

Best regards,
[Your Name]`,
  tone: 'friendly'
}

const defaultFilters: InviteFilters = {
  search: '',
  status: [],
  dateRange: { from: null, to: null },
  source: []
}

export const useInviteStore = create<InviteState>()(
  persist(
    (set, get) => ({
      // Initial state - Funders
      inviteLink: null,
      emailTemplate: defaultEmailTemplate,
      funders: [],
      badges: [],
      filters: defaultFilters,
      selectedFunderIds: [],
      
      // Initial state - Founders
      foundersInviteLink: null,
      foundersEmailTemplate: defaultFoundersEmailTemplate,
      founders: [],
      foundersFilters: defaultFilters,
      selectedFounderIds: [],

      // Actions - Funders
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

      // Actions - Founders
      createFoundersInviteLink: () => {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase()
        const newLink: InviteLink = {
          id: crypto.randomUUID(),
          url: `https://inclusifai.app/join/founders/${code}`,
          code,
          isActive: true,
          expiresAt: null,
          requireEmailVerification: false,
          createdAt: new Date(),
          updatedAt: new Date(),
          clickCount: 0,
          signupCount: 0
        }
        set({ foundersInviteLink: newLink })
      },

      regenerateFoundersInviteLink: () => {
        const currentLink = get().foundersInviteLink
        if (currentLink) {
          const code = Math.random().toString(36).substring(2, 8).toUpperCase()
          const newLink: InviteLink = {
            ...currentLink,
            url: `https://inclusifai.app/join/founders/${code}`,
            code,
            updatedAt: new Date(),
            clickCount: 0
          }
          set({ foundersInviteLink: newLink })
        }
      },

      updateFoundersLinkSettings: (settings) => {
        const currentLink = get().foundersInviteLink
        if (currentLink) {
          set({
            foundersInviteLink: {
              ...currentLink,
              ...settings,
              updatedAt: new Date()
            }
          })
        }
      },

      updateFoundersEmailTemplate: (template) => {
        set({
          foundersEmailTemplate: { ...get().foundersEmailTemplate, ...template }
        })
      },

      addFounder: (founderData) => {
        const newFounder: FounderEntry = {
          ...founderData,
          id: crypto.randomUUID(),
          invitedAt: new Date(),
          lastActivity: new Date(),
          timeline: [{
            id: crypto.randomUUID(),
            type: 'invitation_created',
            description: 'Founder invitation created',
            timestamp: new Date()
          }]
        }
        set({ founders: [...get().founders, newFounder] })
      },

      updateFounderStatus: (id, status) => {
        const founders = get().founders.map(founder => {
          if (founder.id === id) {
            const newEvent = {
              id: crypto.randomUUID(),
              type: status === 'opened' ? 'link_opened' as const : 
                    status === 'signed_up' ? 'signup_completed' as const : 
                    'invitation_created' as const,
              description: `Status changed to ${status}`,
              timestamp: new Date()
            }
            return {
              ...founder,
              status,
              lastActivity: new Date(),
              timeline: [...founder.timeline, newEvent]
            }
          }
          return founder
        })
        set({ founders })
      },

      updateFounderNotes: (id, notes) => {
        const founders = get().founders.map(founder =>
          founder.id === id ? { ...founder, notes } : founder
        )
        set({ founders })
      },

      setFoundersFilters: (newFilters) => {
        set({ foundersFilters: { ...get().foundersFilters, ...newFilters } })
      },

      setSelectedFounderIds: (ids) => {
        set({ selectedFounderIds: ids })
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
        badges: state.badges,
        foundersInviteLink: state.foundersInviteLink,
        foundersEmailTemplate: state.foundersEmailTemplate,
        founders: state.founders
      })
    }
  )
)
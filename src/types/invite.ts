// Invite system types

export interface InviteLink {
  id: string
  url: string
  code: string
  isActive: boolean
  expiresAt: Date | null
  requireEmailVerification: boolean
  createdAt: Date
  updatedAt: Date
  clickCount: number
  signupCount: number
}

export interface EmailTemplate {
  fromName: string
  subject: string
  message: string
  tone: 'concise' | 'friendly' | 'formal'
}

export interface FunderEntry {
  id: string
  name: string
  email: string
  status: 'invited' | 'opened' | 'signed_up'
  source: 'email' | 'whatsapp' | 'other'
  invitedAt: Date
  lastActivity: Date
  notes: string
  timeline: TimelineEvent[]
}

export interface FounderEntry {
  id: string
  name: string
  email: string
  status: 'invited' | 'opened' | 'signed_up'
  source: 'email' | 'whatsapp' | 'other'
  invitedAt: Date
  lastActivity: Date
  notes: string
  timeline: TimelineEvent[]
}

export interface TimelineEvent {
  id: string
  type: 'invitation_created' | 'email_copied' | 'link_opened' | 'signup_completed'
  description: string
  timestamp: Date
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  requirement: number
  reward: string
  isAchieved: boolean
  progress: number
}

export interface InviteFilters {
  search: string
  status: string[]
  dateRange: {
    from: Date | null
    to: Date | null
  }
  source: string[]
}

export interface BulkAction {
  type: 'update_status' | 'add_tag' | 'export_csv'
  selectedIds: string[]
}
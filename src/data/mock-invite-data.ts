import { FunderEntry, Badge } from '@/types/invite'

export const mockFunders: FunderEntry[] = [
  {
    id: '1',
    name: 'Michael Chen',
    email: 'michael.chen@techventures.com',
    status: 'signed_up',
    source: 'email',
    invitedAt: new Date('2024-01-15T10:00:00Z'),
    lastActivity: new Date('2024-01-16T14:30:00Z'),
    notes: 'Very interested in AI/ML startups. Previous investor in series A rounds.',
    timeline: [
      {
        id: 'e1',
        type: 'invitation_created',
        description: 'Invitation created and sent via email',
        timestamp: new Date('2024-01-15T10:00:00Z')
      },
      {
        id: 'e2',
        type: 'email_copied',
        description: 'Email template copied and personalized',
        timestamp: new Date('2024-01-15T10:05:00Z')
      },
      {
        id: 'e3',
        type: 'link_opened',
        description: 'Opened invite link from email',
        timestamp: new Date('2024-01-15T16:20:00Z')
      },
      {
        id: 'e4',
        type: 'signup_completed',
        description: 'Completed signup and profile verification',
        timestamp: new Date('2024-01-16T14:30:00Z')
      }
    ]
  },
  {
    id: '2',
    name: 'Sarah Williams',
    email: 'sarah@angelgroup.io',
    status: 'signed_up',
    source: 'whatsapp',
    invitedAt: new Date('2024-01-18T09:15:00Z'),
    lastActivity: new Date('2024-01-18T11:45:00Z'),
    notes: 'Lead angel in local investor group. Focus on female founders.',
    timeline: [
      {
        id: 'e5',
        type: 'invitation_created',
        description: 'Invitation sent via WhatsApp',
        timestamp: new Date('2024-01-18T09:15:00Z')
      },
      {
        id: 'e6',
        type: 'link_opened',
        description: 'Clicked invite link from WhatsApp',
        timestamp: new Date('2024-01-18T10:30:00Z')
      },
      {
        id: 'e7',
        type: 'signup_completed',
        description: 'Quick signup via social login',
        timestamp: new Date('2024-01-18T11:45:00Z')
      }
    ]
  },
  {
    id: '3',
    name: 'David Rodriguez',
    email: 'david.r@impactfund.org',
    status: 'signed_up',
    source: 'email',
    invitedAt: new Date('2024-01-20T14:00:00Z'),
    lastActivity: new Date('2024-01-21T09:20:00Z'),
    notes: 'Impact investor focused on social entrepreneurship.',
    timeline: [
      {
        id: 'e8',
        type: 'invitation_created',
        description: 'Invitation created for impact investor',
        timestamp: new Date('2024-01-20T14:00:00Z')
      },
      {
        id: 'e9',
        type: 'link_opened',
        description: 'Opened link and browsed platform',
        timestamp: new Date('2024-01-20T19:45:00Z')
      },
      {
        id: 'e10',
        type: 'signup_completed',
        description: 'Completed detailed investor profile',
        timestamp: new Date('2024-01-21T09:20:00Z')
      }
    ]
  },
  {
    id: '4',
    name: 'Jennifer Kim',
    email: 'j.kim@innovatecapital.com',
    status: 'opened',
    source: 'email',
    invitedAt: new Date('2024-01-22T11:30:00Z'),
    lastActivity: new Date('2024-01-22T16:45:00Z'),
    notes: 'VC partner at early-stage fund. Interested in fintech.',
    timeline: [
      {
        id: 'e11',
        type: 'invitation_created',
        description: 'Email invitation sent',
        timestamp: new Date('2024-01-22T11:30:00Z')
      },
      {
        id: 'e12',
        type: 'link_opened',
        description: 'Visited signup page but did not complete',
        timestamp: new Date('2024-01-22T16:45:00Z')
      }
    ]
  },
  {
    id: '5',
    name: 'Robert Thompson',
    email: 'rob@seedstage.vc',
    status: 'opened',
    source: 'other',
    invitedAt: new Date('2024-01-23T08:45:00Z'),
    lastActivity: new Date('2024-01-23T15:20:00Z'),
    notes: 'Met at networking event. Seed stage investor.',
    timeline: [
      {
        id: 'e13',
        type: 'invitation_created',
        description: 'Follow-up from networking event',
        timestamp: new Date('2024-01-23T08:45:00Z')
      },
      {
        id: 'e14',
        type: 'link_opened',
        description: 'Accessed platform via shared link',
        timestamp: new Date('2024-01-23T15:20:00Z')
      }
    ]
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa@growthpartners.com',
    status: 'opened',
    source: 'email',
    invitedAt: new Date('2024-01-24T13:15:00Z'),
    lastActivity: new Date('2024-01-24T17:30:00Z'),
    notes: 'Growth stage investor. Looking for B2B SaaS opportunities.',
    timeline: [
      {
        id: 'e15',
        type: 'invitation_created',
        description: 'Targeted outreach for growth stage funding',
        timestamp: new Date('2024-01-24T13:15:00Z')
      },
      {
        id: 'e16',
        type: 'link_opened',
        description: 'Reviewed startup profile page',
        timestamp: new Date('2024-01-24T17:30:00Z')
      }
    ]
  },
  {
    id: '7',
    name: 'James Wilson',
    email: 'james.wilson@techaccelerator.io',
    status: 'opened',
    source: 'whatsapp',
    invitedAt: new Date('2024-01-25T10:00:00Z'),
    lastActivity: new Date('2024-01-25T12:15:00Z'),
    notes: 'Program director at tech accelerator.',
    timeline: [
      {
        id: 'e17',
        type: 'invitation_created',
        description: 'WhatsApp invitation to accelerator director',
        timestamp: new Date('2024-01-25T10:00:00Z')
      },
      {
        id: 'e18',
        type: 'link_opened',
        description: 'Quick review via mobile device',
        timestamp: new Date('2024-01-25T12:15:00Z')
      }
    ]
  },
  {
    id: '8',
    name: 'Emily Parker',
    email: 'emily@femalefoundersfund.org',
    status: 'invited',
    source: 'email',
    invitedAt: new Date('2024-01-26T16:20:00Z'),
    lastActivity: new Date('2024-01-26T16:20:00Z'),
    notes: 'Female founders fund. Strong network in healthcare tech.',
    timeline: [
      {
        id: 'e19',
        type: 'invitation_created',
        description: 'Outreach to female founders fund',
        timestamp: new Date('2024-01-26T16:20:00Z')
      }
    ]
  },
  {
    id: '9',
    name: 'Alex Morgan',
    email: 'alex@sustainableventures.com',
    status: 'invited',
    source: 'email',
    invitedAt: new Date('2024-01-27T09:30:00Z'),
    lastActivity: new Date('2024-01-27T09:30:00Z'),
    notes: 'Sustainability-focused VC. Interested in climate tech.',
    timeline: [
      {
        id: 'e20',
        type: 'invitation_created',
        description: 'Climate tech investor outreach',
        timestamp: new Date('2024-01-27T09:30:00Z')
      }
    ]
  },
  {
    id: '10',
    name: 'Daniel Lee',
    email: 'daniel.lee@corporatevc.com',
    status: 'invited',
    source: 'other',
    invitedAt: new Date('2024-01-28T14:45:00Z'),
    lastActivity: new Date('2024-01-28T14:45:00Z'),
    notes: 'Corporate VC arm. Focus on strategic partnerships.',
    timeline: [
      {
        id: 'e21',
        type: 'invitation_created',
        description: 'Corporate venture capital outreach',
        timestamp: new Date('2024-01-28T14:45:00Z')
      }
    ]
  },
  {
    id: '11',
    name: 'Rachel Brown',
    email: 'rachel@localangels.net',
    status: 'invited',
    source: 'whatsapp',
    invitedAt: new Date('2024-01-29T11:10:00Z'),
    lastActivity: new Date('2024-01-29T11:10:00Z'),
    notes: 'Local angel network coordinator.',
    timeline: [
      {
        id: 'e22',
        type: 'invitation_created',
        description: 'Local angel network invitation',
        timestamp: new Date('2024-01-29T11:10:00Z')
      }
    ]
  },
  {
    id: '12',
    name: 'Marcus Johnson',
    email: 'marcus@familyoffice.wealth',
    status: 'invited',
    source: 'email',
    invitedAt: new Date('2024-01-30T15:25:00Z'),
    lastActivity: new Date('2024-01-30T15:25:00Z'),
    notes: 'Family office investment advisor. High net worth clients.',
    timeline: [
      {
        id: 'e23',
        type: 'invitation_created',
        description: 'Family office outreach',
        timestamp: new Date('2024-01-30T15:25:00Z')
      }
    ]
  }
]

export const mockBadges: Badge[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Welcome to the investor network',
    icon: '🌟',
    requirement: 1,
    reward: 'Early access to platform features',
    isAchieved: true,
    progress: 3
  },
  {
    id: 'connector',
    name: 'Connector',
    description: 'Building your investor network',
    icon: '🤝',
    requirement: 3,
    reward: 'Priority investor matching',
    isAchieved: true,
    progress: 3
  },
  {
    id: 'super-connector',
    name: 'Super Connector',
    description: 'Expanding your reach significantly',
    icon: '🚀',
    requirement: 10,
    reward: 'Featured startup profile + dedicated success manager',
    isAchieved: false,
    progress: 3
  },
  {
    id: 'champion',
    name: 'Champion',
    description: 'Elite network builder',
    icon: '👑',
    requirement: 25,
    reward: 'VIP access to exclusive investor events',
    isAchieved: false,
    progress: 3
  }
]
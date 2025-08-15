import { create } from 'zustand'

export interface Opportunity {
  id: string
  name: string
  type: 'grant' | 'vc' | 'accelerator' | 'angel' | 'debt'
  source: string
  deadline: string
  status: 'saved' | 'in-progress' | 'submitted' | 'won' | 'rejected'
  probability: number
  urgency: 'today' | '3d' | '7d' | '>7d'
  owner: string
  notes: string
  tags: string[]
  submissionLink?: string
  createdAt: string
  updatedAt: string
}

interface OpportunitiesState {
  opportunities: Opportunity[]
  selectedOpportunityIds: string[]
  filters: {
    search: string
    type: string[]
    source: string[]
    status: string[]
    tags: string[]
    owner: string[]
    deadline: { start?: string; end?: string }
    probability: { min: number; max: number }
  }
  sort: {
    column: string
    direction: 'asc' | 'desc'
  }[]
  savedViews: Array<{
    id: string
    name: string
    filters: any
    isDefault: boolean
    shared: boolean
  }>
  
  // Actions
  setOpportunities: (opportunities: Opportunity[]) => void
  addOpportunity: (opportunity: Opportunity) => void
  updateOpportunity: (id: string, updates: Partial<Opportunity>) => void
  deleteOpportunity: (id: string) => void
  setSelectedOpportunityIds: (ids: string[]) => void
  setFilters: (filters: Partial<OpportunitiesState['filters']>) => void
  setSort: (sort: OpportunitiesState['sort']) => void
  clearFilters: () => void
  saveView: (view: { name: string; filters: any; isDefault?: boolean; shared?: boolean }) => void
}

const defaultFilters = {
  search: '',
  type: [],
  source: [],
  status: [],
  tags: [],
  owner: [],
  deadline: {},
  probability: { min: 0, max: 100 }
}

export const useOpportunitiesStore = create<OpportunitiesState>((set, get) => ({
  opportunities: [],
  selectedOpportunityIds: [],
  filters: defaultFilters,
  sort: [{ column: 'updatedAt', direction: 'desc' }],
  savedViews: [
    { id: 'default', name: 'All Opportunities', filters: defaultFilters, isDefault: true, shared: false },
    { id: 'active', name: 'My Active', filters: { ...defaultFilters, status: ['saved', 'in-progress'] }, isDefault: false, shared: false },
    { id: 'due-soon', name: 'Due Soon', filters: { ...defaultFilters, urgency: ['today', '3d'] }, isDefault: false, shared: false },
  ],
  
  setOpportunities: (opportunities) => set({ opportunities }),
  
  addOpportunity: (opportunity) => set((state) => ({
    opportunities: [opportunity, ...state.opportunities]
  })),
  
  updateOpportunity: (id, updates) => set((state) => ({
    opportunities: state.opportunities.map(opp => 
      opp.id === id ? { ...opp, ...updates, updatedAt: new Date().toISOString() } : opp
    )
  })),
  
  deleteOpportunity: (id) => set((state) => ({
    opportunities: state.opportunities.filter(opp => opp.id !== id),
    selectedOpportunityIds: state.selectedOpportunityIds.filter(oppId => oppId !== id)
  })),
  
  setSelectedOpportunityIds: (ids) => set({ selectedOpportunityIds: ids }),
  
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  setSort: (sort) => set({ sort }),
  
  clearFilters: () => set({ filters: defaultFilters }),
  
  saveView: (view) => set((state) => ({
    savedViews: [...state.savedViews, { 
      ...view, 
      id: Date.now().toString(),
      isDefault: view.isDefault ?? false,
      shared: view.shared ?? false
    }]
  })),
}))
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Plus,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  ChevronDown,
  Calendar,
  User,
  Tag,
  ArrowUpDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/ui/status-badge'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { useOpportunitiesStore } from '@/store/opportunities-store'

// Mock data
const mockOpportunities = [
  {
    id: '1',
    name: 'TechStars Accelerator',
    type: 'accelerator' as const,
    source: 'Direct Application',
    deadline: '2024-03-15',
    status: 'in-progress' as const,
    probability: 75,
    urgency: 'today' as const,
    owner: 'Sarah Johnson',
    notes: 'Submitted initial application, waiting for interview',
    tags: ['accelerator', 'tech', 'seed'],
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-10T15:30:00Z'
  },
  {
    id: '2',
    name: 'Innovation Grant Program',
    type: 'grant' as const,
    source: 'Government Portal',
    deadline: '2024-04-01',
    status: 'submitted' as const,
    probability: 60,
    urgency: '7d' as const,
    owner: 'Sarah Johnson',
    notes: 'Full application submitted with required documentation',
    tags: ['grant', 'innovation', 'government'],
    submissionLink: 'https://grants.gov/submission/12345',
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-02-08T11:45:00Z'
  },
  {
    id: '3',
    name: 'Climate Tech VC Fund',
    type: 'vc' as const,
    source: 'Referral',
    deadline: '2024-05-15',
    status: 'saved' as const,
    probability: 40,
    urgency: '>7d' as const,
    owner: 'Sarah Johnson',
    notes: 'Initial contact made, need to prepare pitch deck',
    tags: ['vc', 'climate', 'series-a'],
    createdAt: '2024-02-05T14:20:00Z',
    updatedAt: '2024-02-05T14:20:00Z'
  }
]

export default function Opportunities() {
  const { 
    opportunities, 
    selectedOpportunityIds,
    filters,
    sort,
    savedViews,
    setOpportunities,
    setSelectedOpportunityIds,
    setFilters,
    setSort
  } = useOpportunitiesStore()

  const [searchParams] = useSearchParams()
  const view = searchParams.get('view')
  const [searchQuery, setSearchQuery] = useState(filters.search)

  useEffect(() => {
    // Initialize with mock data
    setOpportunities(mockOpportunities)
  }, [setOpportunities])

  // Apply view-specific filters
  useEffect(() => {
    switch (view) {
      case 'active':
        setFilters({ status: ['saved', 'in-progress'] })
        break
      case 'due-soon':
        setFilters({ 
          status: [],
          type: [],
          search: ''
        })
        break
      default:
        // All opportunities - clear filters
        if (view === null) {
          setFilters({ status: [], type: [], search: '' })
        }
        break
    }
  }, [view, setFilters])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters({ search: searchQuery })
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, setFilters])

  const filteredOpportunities = opportunities.filter(opp => {
    // Search filter
    if (filters.search && !opp.name.toLowerCase().includes(filters.search.toLowerCase())) {
      return false
    }
    
    // Status filter
    if (filters.status.length > 0 && !filters.status.includes(opp.status)) {
      return false
    }
    
    // Type filter
    if (filters.type.length > 0 && !filters.type.includes(opp.type)) {
      return false
    }
    
    // View-specific filters
    if (view === 'due-soon') {
      // Show only opportunities due today or within 3 days
      return opp.urgency === 'today' || opp.urgency === '3d'
    }
    
    return true
  })

  const handleSelectAll = (checked: boolean) => {
    setSelectedOpportunityIds(checked ? filteredOpportunities.map(o => o.id) : [])
  }

  const handleSelectRow = (id: string, checked: boolean) => {
    setSelectedOpportunityIds(
      checked 
        ? [...selectedOpportunityIds, id]
        : selectedOpportunityIds.filter(selectedId => selectedId !== id)
    )
  }

  const urgencyColors = {
    'today': 'bg-destructive text-destructive-foreground',
    '3d': 'bg-warning text-warning-foreground',
    '7d': 'bg-primary text-primary-foreground',
    '>7d': 'bg-muted text-muted-foreground'
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {view === 'active' ? 'My Active Opportunities' : 
               view === 'due-soon' ? 'Due Soon Opportunities' : 
               'All Opportunities'}
            </h1>
            <p className="text-muted-foreground">
              {view === 'active' ? 'Opportunities you are actively pursuing' :
               view === 'due-soon' ? 'Opportunities with urgent deadlines' :
               'Track and manage your funding opportunities'}
            </p>
          </div>
          <Button className="bg-gradient-brand text-primary-foreground hover:shadow-brand">
            <Plus className="w-4 h-4 mr-2" />
            New Opportunity
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-4 flex-1">
            {/* Saved Views */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  {view === 'active' ? 'My Active' : 
                   view === 'due-soon' ? 'Due Soon' : 
                   'All Opportunities'}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Views</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {savedViews.map((savedView) => (
                  <DropdownMenuItem key={savedView.id} asChild>
                    <a href={savedView.id === 'default' ? '/opportunities' : `/opportunities?view=${savedView.id}`}>
                      {savedView.name}
                    </a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Plus className="w-4 h-4 mr-2" />
                  Save current view
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search */}
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search opportunities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Filters */}
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>

            {/* Export */}
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Active Filters */}
        {(filters.search || filters.status.length > 0 || filters.type.length > 0) && (
          <div className="flex items-center space-x-2 mt-4">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {filters.search && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <span>Search: {filters.search}</span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="ml-1 hover:bg-muted rounded-full p-0.5"
                >
                  ×
                </button>
              </Badge>
            )}
            {filters.status.map(status => (
              <Badge key={status} variant="secondary">
                Status: {status}
              </Badge>
            ))}
            {filters.type.map(type => (
              <Badge key={type} variant="secondary">
                Type: {type}
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery('')
                setFilters({ search: '', status: [], type: [] })
              }}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Bulk Actions */}
      {selectedOpportunityIds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-border bg-accent/50 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {selectedOpportunityIds.length} opportunities selected
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Update Status
              </Button>
              <Button variant="outline" size="sm">
                Add Tags
              </Button>
              <Button variant="outline" size="sm">
                Export Selected
              </Button>
              <Button variant="outline" size="sm">
                Delete
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Data Table */}
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedOpportunityIds.length === filteredOpportunities.length && filteredOpportunities.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-accent/50">
                <div className="flex items-center space-x-1">
                  <span>Name</span>
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Urgency</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Probability</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOpportunities.map((opportunity) => (
              <TableRow 
                key={opportunity.id}
                className="cursor-pointer hover:bg-accent/50"
              >
                <TableCell>
                  <Checkbox
                    checked={selectedOpportunityIds.includes(opportunity.id)}
                    onCheckedChange={(checked) => handleSelectRow(opportunity.id, checked as boolean)}
                  />
                </TableCell>
                <TableCell className="font-medium">
                  {opportunity.name}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {opportunity.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {opportunity.source}
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>{new Date(opportunity.deadline).toLocaleDateString()}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={urgencyColors[opportunity.urgency]}>
                    {opportunity.urgency}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StatusBadge variant={opportunity.status} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${opportunity.probability}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {opportunity.probability}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{opportunity.owner}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {new Date(opportunity.updatedAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem>Add Note</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
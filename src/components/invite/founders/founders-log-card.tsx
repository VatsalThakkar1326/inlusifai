import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  UserCheck, 
  Search, 
  Filter, 
  Plus,
  MoreHorizontal,
  Download,
  Calendar,
  Mail,
  MessageSquare,
  Smartphone,
  CheckCircle,
  Eye,
  UserPlus
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { FunderDetailsSlideOver } from '../funder-details-slide-over'
import { AddManualEntryModal } from '../add-manual-entry-modal'
import { useInviteStore } from '@/store/invite-store'
import { FunderEntry } from '@/types/invite'
import { cn } from '@/lib/utils'

const statusIcons = {
  invited: UserPlus,
  opened: Eye,
  signed_up: CheckCircle
}

const statusColors = {
  invited: 'bg-muted text-muted-foreground',
  opened: 'bg-warning text-warning-foreground',
  signed_up: 'bg-success text-success-foreground'
}

const sourceIcons = {
  email: Mail,
  whatsapp: MessageSquare,
  other: Smartphone
}

export function FoundersLogCard() {
  const { founders, foundersFilters, setFoundersFilters, selectedFounderIds, setSelectedFounderIds } = useInviteStore()
  const [selectedFounder, setSelectedFounder] = useState<FunderEntry | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showSlideOver, setShowSlideOver] = useState(false)

  // Filter founders based on current filters
  const filteredFounders = useMemo(() => {
    return founders.filter(founder => {
      if (foundersFilters.search && !founder.name.toLowerCase().includes(foundersFilters.search.toLowerCase()) && 
          !founder.email.toLowerCase().includes(foundersFilters.search.toLowerCase())) {
        return false
      }
      
      if (foundersFilters.status.length > 0 && !foundersFilters.status.includes(founder.status)) {
        return false
      }
      
      if (foundersFilters.source.length > 0 && !foundersFilters.source.includes(founder.source)) {
        return false
      }
      
      return true
    })
  }, [founders, foundersFilters])

  const handleRowClick = (founder: FunderEntry) => {
    setSelectedFounder(founder)
    setShowSlideOver(true)
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFounderIds(filteredFounders.map(f => f.id))
    } else {
      setSelectedFounderIds([])
    }
  }

  const handleSelectFounder = (founderId: string, checked: boolean) => {
    if (checked) {
      setSelectedFounderIds([...selectedFounderIds, founderId])
    } else {
      setSelectedFounderIds(selectedFounderIds.filter(id => id !== founderId))
    }
  }

  const handleBulkExport = () => {
    // Mock CSV export
    const csvData = filteredFounders
      .filter(f => selectedFounderIds.includes(f.id))
      .map(f => `${f.name},${f.email},${f.status},${f.source},${f.invitedAt.toISOString()}`)
      .join('\n')
    
    const blob = new Blob([`Name,Email,Status,Source,Invited At\n${csvData}`], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'founders-invite-log.csv'
    a.click()
  }

  const formatDate = (date: Date | string) => {
    const dateObj = new Date(date)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(dateObj)
  }

  const isEmpty = filteredFounders.length === 0 && founders.length === 0

  return (
    <>
      <Card id="founders-log">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <UserCheck className="w-5 h-5" />
            <span>Founders Invite Log</span>
          </CardTitle>
          <CardDescription>
            Track co-founder invitations and engagement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={foundersFilters.search}
                onChange={(e) => setFoundersFilters({ search: e.target.value })}
                className="pl-9"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <Select 
                value={foundersFilters.status.length === 0 ? "all" : foundersFilters.status.join(',')} 
                onValueChange={(value) => setFoundersFilters({ status: value === "all" ? [] : value.split(',') })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="invited">Invited</SelectItem>
                  <SelectItem value="opened">Opened</SelectItem>
                  <SelectItem value="signed_up">Signed Up</SelectItem>
                </SelectContent>
              </Select>

              <Select 
                value={foundersFilters.source.length === 0 ? "all" : foundersFilters.source.join(',')} 
                onValueChange={(value) => setFoundersFilters({ source: value === "all" ? [] : value.split(',') })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                onClick={() => setShowAddModal(true)}
                size="sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Entry
              </Button>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedFounderIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/20"
            >
              <span className="text-sm font-medium">
                {selectedFounderIds.length} selected
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkExport}>
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSelectedFounderIds([])}
                >
                  Clear Selection
                </Button>
              </div>
            </motion.div>
          )}

          {/* Table or Empty State */}
          {isEmpty ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                <UserCheck className="w-8 h-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">No founder invites yet</h3>
                <p className="text-muted-foreground">
                  Copy your invite link to get started
                </p>
              </div>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Invite
              </Button>
            </div>
          ) : (
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedFounderIds.length === filteredFounders.length && filteredFounders.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Founder</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Invited</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFounders.map((founder) => {
                    const StatusIcon = statusIcons[founder.status]
                    const SourceIcon = sourceIcons[founder.source]
                    
                    return (
                      <TableRow 
                        key={founder.id}
                        className="cursor-pointer hover:bg-accent/50"
                        onClick={() => handleRowClick(founder)}
                      >
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Checkbox
                            checked={selectedFounderIds.includes(founder.id)}
                            onCheckedChange={(checked) => handleSelectFounder(founder.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{founder.name}</div>
                            <div className="text-sm text-muted-foreground">{founder.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={cn(
                            "flex items-center space-x-1 w-fit",
                            statusColors[founder.status]
                          )}>
                            <StatusIcon className="w-3 h-3" />
                            <span className="capitalize">{founder.status.replace('_', ' ')}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <SourceIcon className="w-4 h-4 text-muted-foreground" />
                            <span className="capitalize">{founder.source}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{formatDate(founder.invitedAt)}</div>
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleRowClick(founder)}>
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                Send Follow-up
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                Remove Entry
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <FunderDetailsSlideOver
        funder={selectedFounder}
        open={showSlideOver}
        onOpenChange={setShowSlideOver}
      />

      <AddManualEntryModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
      />
    </>
  )
}
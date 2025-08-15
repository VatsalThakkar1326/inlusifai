import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus,
  Calendar,
  Phone,
  Mail,
  MessageSquare,
  Filter,
  Search,
  Users,
  Clock,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const mockEvents = [
  {
    id: '1',
    type: 'meeting',
    title: 'Investor Pitch - TechVentures',
    attendees: ['Sarah Johnson', 'Michael Chen - TechVentures'],
    date: '2024-02-15',
    time: '14:00',
    location: 'Zoom',
    notes: 'Presented our MVP and market analysis. Positive feedback on our AI approach.',
    outcome: 'positive',
    nextSteps: 'Send follow-up email with detailed financials by Friday',
    relatedOpportunities: ['TechVentures Series A']
  },
  {
    id: '2',
    type: 'email',
    title: 'Follow-up: Innovation Grant Application',
    attendees: ['Sarah Johnson', 'Dr. Lisa Wang - Grant Committee'],
    date: '2024-02-14',
    time: '10:30',
    notes: 'Clarified questions about our impact metrics and provided additional documentation.',
    outcome: 'neutral',
    nextSteps: 'Await committee decision by March 1st',
    relatedOpportunities: ['Innovation Grant Program']
  },
  {
    id: '3',
    type: 'call',
    title: 'Angel Investor Group - Screening Call',
    attendees: ['Sarah Johnson', 'Robert Kim - Angel Network'],
    date: '2024-02-13',
    time: '16:00',
    location: 'Phone',
    notes: 'Initial screening went well. They want to see our customer traction data.',
    outcome: 'positive',
    nextSteps: 'Prepare customer case studies for next meeting',
    relatedOpportunities: ['Angel Network Funding']
  }
]

const mockContacts = [
  {
    id: '1',
    name: 'Michael Chen',
    role: 'Partner',
    organization: 'TechVentures',
    email: 'michael@techventures.com',
    relationship: 'strong',
    lastContact: '2024-02-15',
    interactions: 3
  },
  {
    id: '2',
    name: 'Dr. Lisa Wang',
    role: 'Committee Chair',
    organization: 'Innovation Foundation',
    email: 'lisa@innovation.org',
    relationship: 'moderate',
    lastContact: '2024-02-14',
    interactions: 2
  },
  {
    id: '3',
    name: 'Robert Kim',
    role: 'Investment Director',
    organization: 'Angel Network',
    email: 'robert@angelnetwork.com',
    relationship: 'new',
    lastContact: '2024-02-13',
    interactions: 1
  }
]

export default function CRM() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredEvents = mockEvents.filter(event => {
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (selectedFilter !== 'all' && event.type !== selectedFilter) {
      return false
    }
    return true
  })

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'meeting': return Calendar
      case 'call': return Phone
      case 'email': return Mail
      default: return MessageSquare
    }
  }

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case 'positive': return 'bg-success/20 text-success border-success/30'
      case 'negative': return 'bg-destructive/20 text-destructive border-destructive/30'
      default: return 'bg-muted/20 text-muted-foreground border-muted/30'
    }
  }

  const getRelationshipColor = (relationship: string) => {
    switch (relationship) {
      case 'strong': return 'bg-success'
      case 'moderate': return 'bg-warning'
      default: return 'bg-muted'
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">CRM Log</h1>
            <p className="text-muted-foreground">
              Track meetings, contacts, and relationships
            </p>
          </div>
          <Button className="bg-gradient-brand text-primary-foreground hover:shadow-brand">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-4 flex-1">
            {/* Search */}
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search events and contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  {selectedFilter === 'all' ? 'All Types' : selectedFilter}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedFilter('all')}>
                  All Types
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFilter('meeting')}>
                  Meetings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFilter('call')}>
                  Calls
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFilter('email')}>
                  Emails
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Calendar */}
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Calendar View
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <Tabs defaultValue="events" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="events">Events & Activities</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-4">
            {/* Events Timeline */}
            <div className="space-y-4">
              {filteredEvents.map((event) => {
                const Icon = getEventIcon(event.type)
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group"
                  >
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          {/* Icon & Date */}
                          <div className="flex flex-col items-center space-y-2">
                            <div className="p-2 bg-primary/10 rounded-full">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div className="text-xs text-muted-foreground text-center">
                              <div>{new Date(event.date).toLocaleDateString()}</div>
                              {event.time && <div>{event.time}</div>}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center justify-between">
                              <h3 className="font-medium text-lg">{event.title}</h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className={getOutcomeColor(event.outcome)}>
                                  {event.outcome}
                                </Badge>
                                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                              </div>
                            </div>

                            {/* Attendees */}
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4 text-muted-foreground" />
                              <div className="flex flex-wrap gap-1">
                                {event.attendees.map((attendee, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {attendee}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Location */}
                            {event.location && (
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <span>📍 {event.location}</span>
                              </div>
                            )}

                            {/* Notes */}
                            <p className="text-sm text-muted-foreground">{event.notes}</p>

                            {/* Next Steps */}
                            {event.nextSteps && (
                              <div className="p-3 bg-accent/30 rounded-md">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Clock className="w-4 h-4 text-primary" />
                                  <span className="font-medium text-sm">Next Steps</span>
                                </div>
                                <p className="text-sm">{event.nextSteps}</p>
                              </div>
                            )}

                            {/* Related Opportunities */}
                            {event.relatedOpportunities && (
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-muted-foreground">Related:</span>
                                {event.relatedOpportunities.map((opp, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {opp}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-4">
            {/* Contacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockContacts.map((contact) => (
                <motion.div
                  key={contact.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-brand rounded-full flex items-center justify-center">
                            <span className="text-white font-medium">
                              {contact.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <CardTitle className="text-lg">{contact.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">
                              {contact.role} at {contact.organization}
                            </p>
                          </div>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${getRelationshipColor(contact.relationship)}`} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 text-sm">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate">{contact.email}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Last contact: {new Date(contact.lastContact).toLocaleDateString()}
                          </span>
                          <Badge variant="outline">
                            {contact.interactions} interactions
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground capitalize">
                            {contact.relationship} relationship
                          </span>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
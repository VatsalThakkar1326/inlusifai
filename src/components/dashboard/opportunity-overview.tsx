import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { MetricCard } from "@/components/ui/metric-card"
import { Progress } from "@/components/ui/progress"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  Target, 
  TrendingUp, 
  Users,
  Filter,
  Plus
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

const opportunities = [
  {
    id: 1,
    name: "TechStars Accelerator",
    type: "Accelerator",
    amount: "$120,000",
    deadline: "March 15, 2024",
    status: "in-progress" as const,
    probability: 75,
    lastUpdate: "2 days ago"
  },
  {
    id: 2,
    name: "Series A - VC Partners",
    type: "Venture Capital",
    amount: "$2.5M",
    deadline: "April 30, 2024",
    status: "submitted" as const,
    probability: 60,
    lastUpdate: "1 week ago"
  },
  {
    id: 3,
    name: "Innovation Grant",
    type: "Grant",
    amount: "$50,000",
    deadline: "February 28, 2024",
    status: "saved" as const,
    probability: 40,
    lastUpdate: "3 days ago"
  },
  {
    id: 4,
    name: "Angel Investor Group",
    type: "Angel",
    amount: "$500K",
    deadline: "March 31, 2024",
    status: "won" as const,
    probability: 100,
    lastUpdate: "Yesterday"
  }
]

export function OpportunityOverview() {
  const navigate = useNavigate()
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    status: [] as string[],
    type: [] as string[]
  })

  const handleFilterChange = (type: 'status' | 'type', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value) 
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }))
  }

  const handleApplyFilters = () => {
    toast({
      title: "Filters Applied! 🔍",
      description: `Showing opportunities filtered by ${filters.status.length + filters.type.length} criteria.`,
    })
    setFilterOpen(false)
  }

  const handleOpportunityClick = (opportunity: any) => {
    navigate(`/opportunities?highlight=${opportunity.id}`)
  }

  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          title="Total Opportunities"
          value="24"
          change="+4 this month"
          changeType="positive"
          icon={<Target className="w-4 h-4" />}
        />
        <MetricCard
          title="Funding Pipeline"
          value="$3.2M"
          change="+18% from last month"
          changeType="positive"
          icon={<DollarSign className="w-4 h-4" />}
        />
        <MetricCard
          title="Success Rate"
          value="68%"
          change="+5% improvement"
          changeType="positive"
          icon={<TrendingUp className="w-4 h-4" />}
        />
        <MetricCard
          title="Active Meetings"
          value="12"
          change="3 this week"
          changeType="neutral"
          icon={<Users className="w-4 h-4" />}
        />
      </div>

      {/* Pipeline Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Funding Pipeline Progress
            <Popover open={filterOpen} onOpenChange={setFilterOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-4">
                  <h4 className="font-medium leading-none">Filter Options</h4>
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Status</Label>
                    {["saved", "in-progress", "submitted", "won"].map((status) => (
                      <div key={status} className="flex items-center space-x-2">
                        <Checkbox
                          id={`status-${status}`}
                          checked={filters.status.includes(status)}
                          onCheckedChange={() => handleFilterChange('status', status)}
                        />
                        <Label htmlFor={`status-${status}`} className="text-sm capitalize">
                          {status.replace('-', ' ')}
                        </Label>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Type</Label>
                    {["Grant", "Venture Capital", "Angel", "Accelerator"].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`type-${type}`}
                          checked={filters.type.includes(type)}
                          onCheckedChange={() => handleFilterChange('type', type)}
                        />
                        <Label htmlFor={`type-${type}`} className="text-sm">
                          {type}
                        </Label>
                      </div>
                    ))}
                  </div>
                  
                  <Button onClick={handleApplyFilters} className="w-full">
                    Apply Filters
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </CardTitle>
          <CardDescription>
            Track your funding opportunities through each stage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">8</div>
              <div className="text-sm text-muted-foreground">Saved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">6</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-trust">7</div>
              <div className="text-sm text-muted-foreground">Submitted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">3</div>
              <div className="text-sm text-muted-foreground">Won</div>
            </div>
          </div>
          <Progress value={68} className="h-2" />
          <p className="text-sm text-muted-foreground mt-2">68% completion rate this quarter</p>
        </CardContent>
      </Card>

      {/* Recent Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Recent Opportunities
            <Button 
              variant="default" 
              size="sm"
              onClick={() => navigate("/opportunities?action=add")}
            >
              <Plus className="w-4 h-4" />
              Add New
            </Button>
          </CardTitle>
          <CardDescription>
            Your latest funding opportunities and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {opportunities.map((opportunity) => (
              <div
                key={opportunity.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
                onClick={() => handleOpportunityClick(opportunity)}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium">{opportunity.name}</h4>
                    <StatusBadge variant={opportunity.status}>
                      {opportunity.status.replace('-', ' ')}
                    </StatusBadge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {opportunity.amount}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {opportunity.deadline}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {opportunity.lastUpdate}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">{opportunity.probability}%</div>
                    <div className="text-xs text-muted-foreground">Success Rate</div>
                  </div>
                  <Progress value={opportunity.probability} className="w-16 h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { MetricCard } from "@/components/ui/metric-card"
import { Progress } from "@/components/ui/progress"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  ResponsiveContainer
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown,
  Calendar as CalendarIcon,
  Download, 
  Filter,
  DollarSign,
  Target,
  Clock,
  Trophy
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"

const monthlyData = [
  { month: "Jan", applications: 12, meetings: 8, funding: 450000, success: 2 },
  { month: "Feb", applications: 15, meetings: 12, funding: 680000, success: 3 },
  { month: "Mar", applications: 18, meetings: 15, funding: 920000, success: 4 },
  { month: "Apr", applications: 22, meetings: 18, funding: 1200000, success: 5 },
  { month: "May", applications: 25, meetings: 22, funding: 1450000, success: 6 },
  { month: "Jun", applications: 28, meetings: 25, funding: 1680000, success: 7 }
]

const pipelineData = [
  { name: "Saved", value: 8, color: "#64748b" },
  { name: "In Progress", value: 12, color: "#f59e0b" },
  { name: "Submitted", value: 7, color: "#3b82f6" },
  { name: "Won", value: 3, color: "#10b981" },
  { name: "Rejected", value: 5, color: "#ef4444" }
]

const conversionData = [
  { stage: "Initial Interest", value: 100, conversion: 100 },
  { stage: "Application Started", value: 85, conversion: 85 },
  { stage: "Meeting Scheduled", value: 68, conversion: 68 },
  { stage: "Proposal Submitted", value: 45, conversion: 45 },
  { stage: "Final Review", value: 28, conversion: 28 },
  { stage: "Funded", value: 18, conversion: 18 }
]

export default function Analytics() {
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [selectedMetric, setSelectedMetric] = useState("funding")
  const [datePickerOpen, setDatePickerOpen] = useState(false)

  const handleExport = () => {
    toast({
      title: "Report Exported! 📊",
      description: "Your analytics report has been downloaded as a PDF.",
    })
  }

  const handleDateSelect = (date: Date | undefined) => {
    if (!dateRange.from || (dateRange.from && dateRange.to)) {
      setDateRange({ from: date, to: undefined })
    } else if (date && date >= dateRange.from) {
      setDateRange({ from: dateRange.from, to: date })
      setDatePickerOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              Analytics Dashboard 📊
            </h1>
            <p className="text-muted-foreground">
              Track your funding performance and identify growth opportunities.
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-fit">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, "LLL dd")} - {format(dateRange.to, "LLL dd")}
                      </>
                    ) : (
                      format(dateRange.from, "LLL dd, y")
                    )
                  ) : (
                    "Select date range"
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={dateRange.from}
                  onSelect={handleDateSelect}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            
            <Button onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard
            title="Total Funding Raised"
            value="$1.68M"
            change="+28% from last month"
            changeType="positive"
            icon={<DollarSign className="w-4 h-4" />}
          />
          <MetricCard
            title="Success Rate"
            value="72%"
            change="+5% improvement"
            changeType="positive"
            icon={<Trophy className="w-4 h-4" />}
          />
          <MetricCard
            title="Active Opportunities"
            value="28"
            change="+4 this month"
            changeType="positive"
            icon={<Target className="w-4 h-4" />}
          />
          <MetricCard
            title="Avg. Time to Close"
            value="45 days"
            change="-8 days faster"
            changeType="positive"
            icon={<Clock className="w-4 h-4" />}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Monthly Trends
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-fit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="funding">Funding Amount</SelectItem>
                    <SelectItem value="applications">Applications</SelectItem>
                    <SelectItem value="meetings">Meetings</SelectItem>
                    <SelectItem value="success">Success Count</SelectItem>
                  </SelectContent>
                </Select>
              </CardTitle>
              <CardDescription>
                Track your performance over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey={selectedMetric} 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pipeline Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Pipeline Distribution</CardTitle>
              <CardDescription>
                Current status of all opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pipelineData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {pipelineData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {pipelineData.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}: {item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
            <CardDescription>
              Track how opportunities progress through your funding pipeline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {conversionData.map((stage, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{stage.stage}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">
                        {stage.value} opportunities
                      </span>
                      <Badge variant="outline">
                        {stage.conversion}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={stage.conversion} className="h-3" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>
              AI-powered recommendations to improve your funding success
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 border rounded-lg bg-trust/5">
                <TrendingUp className="w-5 h-5 text-trust mt-0.5" />
                <div>
                  <h4 className="font-medium text-trust">Opportunity Identified</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your success rate with venture capital applications has increased by 15% this quarter. 
                    Consider focusing more resources on VC opportunities.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 border rounded-lg bg-warning/5">
                <Clock className="w-5 h-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-warning">Action Recommended</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    You have 3 applications approaching their deadlines in the next 7 days. 
                    Prioritize completing these submissions.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 border rounded-lg bg-primary/5">
                <Target className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium text-primary">Goal Progress</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    You're 68% towards your Q1 funding goal of $2M. Based on current pipeline, 
                    you're on track to exceed this target.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
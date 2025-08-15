import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { OpportunityOverview } from "@/components/dashboard/opportunity-overview"
import { AIAssistantPreview } from "@/components/dashboard/ai-assistant-preview"
import { MeetingSchedulerModal } from "@/components/modals/meeting-scheduler-modal"
import { PipelineUpdateModal } from "@/components/modals/pipeline-update-modal"
import { TaskDetailsModal } from "@/components/modals/task-details-modal"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Calendar, 
  Clock, 
  MessageSquare, 
  TrendingUp,
  Bell,
  Star,
  ExternalLink
} from "lucide-react"

const upcomingTasks = [
  {
    id: 1,
    title: "Complete TechStars application",
    type: "Application",
    dueDate: "Today",
    priority: "high"
  },
  {
    id: 2,
    title: "Follow up with VC Partners",
    type: "Meeting",
    dueDate: "Tomorrow",
    priority: "medium"
  },
  {
    id: 3,
    title: "Prepare pitch deck updates",
    type: "Preparation",
    dueDate: "March 10",
    priority: "low"
  }
]

const recentActivity = [
  {
    id: 1,
    action: "Added new opportunity",
    target: "Innovation Grant Program",
    time: "2 hours ago",
    type: "opportunity"
  },
  {
    id: 2,
    action: "Meeting completed",
    target: "Angel Investor Group",
    time: "Yesterday",
    type: "meeting"
  },
  {
    id: 3,
    action: "AI content generated",
    target: "Impact Statement Draft",
    time: "2 days ago",
    type: "ai"
  }
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [meetingModalOpen, setMeetingModalOpen] = useState(false)
  const [pipelineModalOpen, setPipelineModalOpen] = useState(false)
  const [taskModalOpen, setTaskModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<any>(null)

  const handleTaskClick = (task: any) => {
    setSelectedTask(task)
    setTaskModalOpen(true)
  }

  const handleActivityClick = (activity: any) => {
    switch (activity.type) {
      case "opportunity":
        navigate("/opportunities")
        break
      case "meeting":
        setMeetingModalOpen(true)
        break
      case "ai":
        navigate("/ai")
        break
    }
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, Sarah! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your funding journey today.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Dashboard */}
          <div className="lg:col-span-2 space-y-8">
            <OpportunityOverview />
            <AIAssistantPreview />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setMeetingModalOpen(true)}
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Investor Meeting
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate("/ai")}
                >
                  <MessageSquare className="w-4 h-4" />
                  Generate Follow-up Email
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setPipelineModalOpen(true)}
                >
                  <TrendingUp className="w-4 h-4" />
                  Update Pipeline Status
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate("/invite")}
                >
                  <ExternalLink className="w-4 h-4" />
                  Invite funders with a pre‑filled message link
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Upcoming Tasks</span>
                </CardTitle>
                <CardDescription>
                  Important deadlines and reminders
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
                      onClick={() => handleTaskClick(task)}
                    >
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span>{task.type}</span>
                          <span>•</span>
                          <span className={
                            task.dueDate === "Today" ? "text-warning font-medium" : ""
                          }>
                            {task.dueDate}
                          </span>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        task.priority === "high" ? "bg-destructive" :
                        task.priority === "medium" ? "bg-warning" :
                        "bg-success"
                      }`} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-4 h-4" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div 
                      key={activity.id} 
                      className="flex items-start space-x-3 hover:bg-accent/30 p-2 rounded-lg transition-colors cursor-pointer"
                      onClick={() => handleActivityClick(activity)}
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "opportunity" ? "bg-primary" :
                        activity.type === "meeting" ? "bg-trust" :
                        "bg-success"
                      }`} />
                      <div className="space-y-1 flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.action}</span>
                          {" "}
                          <span className="text-muted-foreground">{activity.target}</span>
                          <ExternalLink className="w-3 h-3 ml-1 inline opacity-50" />
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Modals */}
      <MeetingSchedulerModal 
        open={meetingModalOpen} 
        onOpenChange={setMeetingModalOpen} 
      />
      <PipelineUpdateModal 
        open={pipelineModalOpen} 
        onOpenChange={setPipelineModalOpen} 
      />
      <TaskDetailsModal 
        task={selectedTask}
        open={taskModalOpen} 
        onOpenChange={setTaskModalOpen} 
      />
    </div>
  )
}
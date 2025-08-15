import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Pause,
  Edit3
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Task {
  id: number
  title: string
  type: string
  dueDate: string
  priority: "high" | "medium" | "low"
  description?: string
  status?: "pending" | "in-progress" | "completed"
}

interface TaskDetailsModalProps {
  task: Task | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TaskDetailsModal({ task, open, onOpenChange }: TaskDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [notes, setNotes] = useState("")
  const [newDueDate, setNewDueDate] = useState<Date>()
  const [newPriority, setNewPriority] = useState<string>("")

  if (!task) return null

  const handleComplete = () => {
    toast({
      title: "Task Completed! ✅",
      description: `"${task.title}" has been marked as completed.`,
    })
    onOpenChange(false)
  }

  const handleSnooze = () => {
    toast({
      title: "Task Snoozed 😴",
      description: `"${task.title}" has been snoozed until tomorrow.`,
    })
    onOpenChange(false)
  }

  const handleSaveChanges = () => {
    toast({
      title: "Task Updated! 📝",
      description: `Changes to "${task.title}" have been saved.`,
    })
    setIsEditing(false)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-destructive"
      case "medium": return "text-warning"
      case "low": return "text-success"
      default: return "text-muted-foreground"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertCircle className="w-4 h-4" />
      case "medium": return <Clock className="w-4 h-4" />
      case "low": return <CheckCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center space-x-2">
              {getPriorityIcon(task.priority)}
              <span>Task Details</span>
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit3 className="w-4 h-4" />
            </Button>
          </DialogTitle>
          <DialogDescription>
            Manage and track your task progress
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Task Info */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{task.title}</h3>
              <div className="flex items-center space-x-3 mt-2">
                <Badge variant="outline">{task.type}</Badge>
                <Badge 
                  variant="outline" 
                  className={getPriorityColor(task.priority)}
                >
                  {task.priority} priority
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Due: {task.dueDate}
                </span>
              </div>
            </div>

            {isEditing ? (
              <div className="space-y-4 p-4 border rounded-lg bg-accent/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !newDueDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {newDueDate ? format(newDueDate, "PPP") : task.dueDate}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={newDueDate}
                          onSelect={setNewDueDate}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select value={newPriority || task.priority} onValueChange={setNewPriority}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="low">Low Priority</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button onClick={handleSaveChanges} className="w-full">
                  Save Changes
                </Button>
              </div>
            ) : (
              <div className="p-4 border rounded-lg bg-muted/20">
                <p className="text-sm text-muted-foreground">
                  {task.description || "Complete this important task to move your funding journey forward. Click edit to add more details or update the timeline."}
                </p>
              </div>
            )}
          </div>

          {/* Notes Section */}
          <div className="space-y-2">
            <Label htmlFor="notes">Add Notes</Label>
            <Textarea
              id="notes"
              placeholder="Add any notes or updates about this task..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={handleSnooze}>
              <Pause className="w-4 h-4 mr-2" />
              Snooze
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <Button onClick={handleComplete}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
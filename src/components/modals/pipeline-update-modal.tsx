import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"
import { TrendingUp, CheckCircle, Clock } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface PipelineUpdateModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const mockOpportunities = [
  { id: 1, name: "TechStars Accelerator", status: "in-progress" as const },
  { id: 2, name: "Innovation Grant", status: "saved" as const },
  { id: 3, name: "Angel Investor Group", status: "submitted" as const },
  { id: 4, name: "Seed Round - VC Partners", status: "in-progress" as const },
]

export function PipelineUpdateModal({ open, onOpenChange }: PipelineUpdateModalProps) {
  const [selectedOpportunities, setSelectedOpportunities] = useState<number[]>([])
  const [newStatus, setNewStatus] = useState<string>("")
  const [updateNotes, setUpdateNotes] = useState("")

  const handleOpportunityToggle = (opportunityId: number) => {
    setSelectedOpportunities(prev =>
      prev.includes(opportunityId)
        ? prev.filter(id => id !== opportunityId)
        : [...prev, opportunityId]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (selectedOpportunities.length === 0) {
      toast({
        title: "No opportunities selected",
        description: "Please select at least one opportunity to update.",
        variant: "destructive"
      })
      return
    }

    if (!newStatus) {
      toast({
        title: "No status selected",
        description: "Please select a new status for the selected opportunities.",
        variant: "destructive"
      })
      return
    }

    toast({
      title: "Pipeline Updated! 🚀",
      description: `${selectedOpportunities.length} opportunity(ies) have been updated to "${newStatus.replace('-', ' ')}" status.`,
    })
    
    onOpenChange(false)
    
    // Reset form
    setSelectedOpportunities([])
    setNewStatus("")
    setUpdateNotes("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Update Pipeline Status</span>
          </DialogTitle>
          <DialogDescription>
            Bulk update the status of multiple opportunities in your funding pipeline.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Opportunity Selection */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Select Opportunities</Label>
            <div className="space-y-3 max-h-60 overflow-y-auto border rounded-lg p-3">
              {mockOpportunities.map((opportunity) => (
                <div
                  key={opportunity.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <Checkbox
                    id={`opportunity-${opportunity.id}`}
                    checked={selectedOpportunities.includes(opportunity.id)}
                    onCheckedChange={() => handleOpportunityToggle(opportunity.id)}
                  />
                  <div className="flex items-center justify-between flex-1">
                    <Label
                      htmlFor={`opportunity-${opportunity.id}`}
                      className="font-medium cursor-pointer"
                    >
                      {opportunity.name}
                    </Label>
                    <StatusBadge variant={opportunity.status}>
                      {opportunity.status.replace('-', ' ')}
                    </StatusBadge>
                  </div>
                </div>
              ))}
            </div>
            {selectedOpportunities.length > 0 && (
              <Badge variant="secondary" className="w-fit">
                {selectedOpportunities.length} selected
              </Badge>
            )}
          </div>

          {/* Status Selection */}
          <div className="space-y-2">
            <Label htmlFor="status">New Status</Label>
            <Select value={newStatus} onValueChange={setNewStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Select new status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="saved">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                    <span>Saved</span>
                  </div>
                </SelectItem>
                <SelectItem value="in-progress">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3 h-3 text-warning" />
                    <span>In Progress</span>
                  </div>
                </SelectItem>
                <SelectItem value="submitted">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-trust"></div>
                    <span>Submitted</span>
                  </div>
                </SelectItem>
                <SelectItem value="won">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-success" />
                    <span>Won</span>
                  </div>
                </SelectItem>
                <SelectItem value="rejected">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-destructive"></div>
                    <span>Rejected</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Update Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Update Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any notes about this status update..."
              value={updateNotes}
              onChange={(e) => setUpdateNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <TrendingUp className="w-4 h-4 mr-2" />
              Update Status
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
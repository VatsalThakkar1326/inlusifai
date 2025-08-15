import { useState } from 'react'
import { Download, FileText, Database, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { useToast } from '@/hooks/use-toast'

interface DataExportModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DataExportModal({ open, onOpenChange }: DataExportModalProps) {
  const { toast } = useToast()
  const [selectedData, setSelectedData] = useState({
    profile: true,
    settings: true,
    activity: false,
    documents: false,
  })
  const [format, setFormat] = useState('json')
  const [isExporting, setIsExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleDataToggle = (key: keyof typeof selectedData) => {
    setSelectedData(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleExport = async () => {
    const selectedItems = Object.entries(selectedData).filter(([_, selected]) => selected)
    
    if (selectedItems.length === 0) {
      toast({
        title: "No data selected",
        description: "Please select at least one data type to export.",
        variant: "destructive",
      })
      return
    }

    setIsExporting(true)
    setProgress(0)

    // Simulate export progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200))
      setProgress(i)
    }

    // Simulate file download
    const data = {
      exportDate: new Date().toISOString(),
      format,
      data: selectedItems.reduce((acc, [key]) => {
        acc[key] = `Sample ${key} data`
        return acc
      }, {} as Record<string, string>)
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { 
      type: format === 'json' ? 'application/json' : 'text/csv' 
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `inclusif-data-export.${format}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    setIsExporting(false)
    setProgress(0)
    onOpenChange(false)
    
    toast({
      title: "Export completed",
      description: "Your data has been successfully exported and downloaded.",
    })
  }

  const dataTypes = [
    { key: 'profile', label: 'Profile Information', icon: FileText },
    { key: 'settings', label: 'App Settings & Preferences', icon: Database },
    { key: 'activity', label: 'Activity History', icon: Calendar },
    { key: 'documents', label: 'Documents & Files', icon: FileText },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Your Data</DialogTitle>
          <DialogDescription>
            Select the data you want to export and choose a format.
          </DialogDescription>
        </DialogHeader>
        
        {isExporting ? (
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="font-medium">Preparing your export...</p>
              <p className="text-sm text-muted-foreground">This may take a few moments</p>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-xs text-center text-muted-foreground">{progress}% complete</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Data Selection */}
            <div>
              <Label className="text-sm font-medium">Select data to export:</Label>
              <div className="mt-3 space-y-3">
                {dataTypes.map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center space-x-3">
                    <Checkbox
                      id={key}
                      checked={selectedData[key as keyof typeof selectedData]}
                      onCheckedChange={() => handleDataToggle(key as keyof typeof selectedData)}
                    />
                    <Label htmlFor={key} className="flex items-center space-x-2 cursor-pointer">
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Format Selection */}
            <div>
              <Label className="text-sm font-medium">Export format:</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="json">JSON (.json)</SelectItem>
                  <SelectItem value="csv">CSV (.csv)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
            disabled={isExporting}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleExport} 
            disabled={isExporting}
          >
            <Download className="w-4 h-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export Data'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
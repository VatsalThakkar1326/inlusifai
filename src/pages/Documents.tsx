import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Upload, 
  File, 
  FileText, 
  Download, 
  Search, 
  Filter,
  Plus,
  Eye,
  Clock,
  User,
  Calendar
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

const mockDocuments = [
  {
    id: 1,
    name: "TechStars Application - Business Plan.pdf",
    type: "Business Plan",
    size: "2.4 MB",
    uploadedAt: "2024-01-15",
    uploadedBy: "Sarah Chen",
    status: "Submitted",
    category: "Application",
    tags: ["TechStars", "Business Plan", "Q1 2024"]
  },
  {
    id: 2,
    name: "Financial Projections 2024-2026.xlsx",
    type: "Financial Model",
    size: "1.8 MB",
    uploadedAt: "2024-01-12",
    uploadedBy: "Sarah Chen",
    status: "Draft",
    category: "Financial",
    tags: ["Projections", "Excel", "Financial Model"]
  },
  {
    id: 3,
    name: "Pitch Deck - Series A.pptx",
    type: "Presentation",
    size: "15.2 MB",
    uploadedAt: "2024-01-10",
    uploadedBy: "Sarah Chen",
    status: "Final",
    category: "Presentation",
    tags: ["Pitch Deck", "Series A", "Investor"]
  },
  {
    id: 4,
    name: "Grant Application - Innovation Fund.docx",
    type: "Grant Application",
    size: "892 KB",
    uploadedAt: "2024-01-08",
    uploadedBy: "Sarah Chen",
    status: "Submitted",
    category: "Grant",
    tags: ["Grant", "Innovation Fund", "Government"]
  },
  {
    id: 5,
    name: "Team Bios and Resumes.pdf",
    type: "Team Documentation",
    size: "3.1 MB",
    uploadedAt: "2024-01-05",
    uploadedBy: "Sarah Chen",
    status: "Current",
    category: "Team",
    tags: ["Team", "Bios", "Resumes"]
  }
]

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isDragOver, setIsDragOver] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      toast({
        title: "Files Uploaded! 📄",
        description: `${files.length} file(s) have been uploaded to your document vault.`,
      })
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      toast({
        title: "Files Uploaded! 📄",
        description: `${files.length} file(s) have been uploaded via drag & drop.`,
      })
    }
  }

  const handleDocumentAction = (action: string, docName: string) => {
    toast({
      title: `Document ${action}! 📁`,
      description: `"${docName}" has been ${action.toLowerCase()}.`,
    })
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return <File className="w-4 h-4 text-red-500" />
    if (type.includes("excel") || type.includes("xlsx")) return <FileText className="w-4 h-4 text-green-500" />
    if (type.includes("powerpoint") || type.includes("pptx")) return <FileText className="w-4 h-4 text-blue-500" />
    if (type.includes("word") || type.includes("docx")) return <FileText className="w-4 h-4 text-blue-600" />
    return <FileText className="w-4 h-4" />
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "submitted": return "default"
      case "draft": return "secondary"
      case "final": return "default"
      case "current": return "outline"
      default: return "secondary"
    }
  }

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || doc.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Document Vault 📁
          </h1>
          <p className="text-muted-foreground">
            Organize and manage all your funding-related documents in one secure place.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="flex items-center p-6">
              <File className="w-8 h-8 text-primary mr-3" />
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-xs text-muted-foreground">Total Documents</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center p-6">
              <Upload className="w-8 h-8 text-trust mr-3" />
              <div>
                <p className="text-2xl font-bold">127 MB</p>
                <p className="text-xs text-muted-foreground">Storage Used</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center p-6">
              <Eye className="w-8 h-8 text-success mr-3" />
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-muted-foreground">Shared</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center p-6">
              <Clock className="w-8 h-8 text-warning mr-3" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload Area */}
        <Card>
          <CardContent className="p-6">
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragOver ? "border-primary bg-primary/5" : "border-border"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Upload Documents</h3>
              <p className="text-muted-foreground mb-4">
                Drag and drop files here, or click to browse
              </p>
              <div className="flex gap-2 justify-center">
                <Button asChild>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Plus className="w-4 h-4 mr-2" />
                    Choose Files
                    <input
                      id="file-upload"
                      type="file"
                      multiple
                      className="hidden"
                      onChange={handleFileUpload}
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                    />
                  </label>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Supported: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT (Max 10MB each)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Document Library</CardTitle>
            <CardDescription>Search and filter your documents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search documents, tags, or content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="application">Applications</SelectItem>
                  <SelectItem value="financial">Financial</SelectItem>
                  <SelectItem value="presentation">Presentations</SelectItem>
                  <SelectItem value="grant">Grants</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Documents List */}
            <div className="space-y-3">
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    {getFileIcon(doc.type)}
                    <div className="space-y-1">
                      <h4 className="font-medium">{doc.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {doc.uploadedBy}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {doc.uploadedAt}
                        </span>
                        <span>{doc.size}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {doc.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Badge variant={getStatusColor(doc.status) as any}>
                      {doc.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDocumentAction("Viewed", doc.name)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDocumentAction("Downloaded", doc.name)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
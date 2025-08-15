import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Brain, 
  FileText, 
  MessageSquare, 
  Sparkles, 
  ChevronRight,
  Zap
} from "lucide-react"

const aiTemplates = [
  {
    id: 1,
    name: "Impact Statement",
    description: "Generate compelling impact statements for grant applications",
    category: "Grant Writing",
    usage: "High",
    icon: <Sparkles className="w-4 h-4" />
  },
  {
    id: 2,
    name: "Pitch Deck Content",
    description: "Create investor-ready pitch deck sections and talking points",
    category: "Fundraising",
    usage: "Medium",
    icon: <FileText className="w-4 h-4" />
  },
  {
    id: 3,
    name: "Follow-up Emails",
    description: "Craft professional follow-up emails for investor meetings",
    category: "Communication",
    usage: "High",
    icon: <MessageSquare className="w-4 h-4" />
  }
]

const recentGenerations = [
  {
    id: 1,
    title: "TechStars Application - Mission Statement",
    type: "Impact Statement",
    generatedAt: "2 hours ago",
    status: "Used"
  },
  {
    id: 2,
    title: "VC Partners Follow-up Email",
    type: "Follow-up Email",
    generatedAt: "1 day ago",
    status: "Draft"
  }
]

export function AIAssistantPreview() {
  const navigate = useNavigate()

  const handleTemplateClick = (templateId: number) => {
    navigate(`/ai?template=${templateId}`)
  }

  const handleViewGeneration = (generationId: number) => {
    navigate(`/ai?view=${generationId}`)
  }

  return (
    <div className="space-y-6">
      {/* AI Assistant Header */}
      <Card className="bg-gradient-subtle border-0">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-brand rounded-lg">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span>AI Writing Assistant</span>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Beta
            </Badge>
          </CardTitle>
          <CardDescription>
            Generate professional funding content with AI-powered templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">127</div>
                <div className="text-xs text-muted-foreground">Documents Generated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-trust">89%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">2.4x</div>
                <div className="text-xs text-muted-foreground">Time Saved</div>
              </div>
            </div>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate("/ai")}
            >
              <Zap className="w-4 h-4" />
              Start Writing
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Template Library */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Templates</CardTitle>
          <CardDescription>
            Quick access to your most-used AI writing templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiTemplates.map((template) => (
              <Card 
                key={template.id} 
                className="hover:shadow-card transition-all duration-200 cursor-pointer"
                onClick={() => handleTemplateClick(template.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-accent rounded-lg">
                      {template.icon}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{template.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          {template.usage}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {template.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-primary font-medium">
                          {template.category}
                        </span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Generations */}
      <Card>
        <CardHeader>
          <CardTitle>Recent AI Generations</CardTitle>
          <CardDescription>
            Your latest AI-generated content and drafts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentGenerations.map((generation) => (
              <div
                key={generation.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="space-y-1">
                  <h4 className="font-medium text-sm">{generation.title}</h4>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span>{generation.type}</span>
                    <span>•</span>
                    <span>{generation.generatedAt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={generation.status === "Used" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {generation.status}
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleViewGeneration(generation.id)}
                  >
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
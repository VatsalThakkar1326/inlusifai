import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Send,
  Bot,
  User,
  Copy,
  Download,
  Save,
  RotateCcw,
  Sparkles,
  FileText,
  MessageSquare,
  Mail,
  Target,
  Presentation
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const templates = [
  {
    id: 'impact-statement',
    title: 'Impact Statement',
    description: 'Generate compelling impact statements for grant applications',
    icon: Target,
    category: 'Grant Writing',
    fields: [
      { name: 'problem', label: 'Problem Statement', type: 'textarea', placeholder: 'Describe the problem your startup addresses...' },
      { name: 'solution', label: 'Your Solution', type: 'textarea', placeholder: 'Explain how your solution works...' },
      { name: 'target', label: 'Target Audience', type: 'text', placeholder: 'Who benefits from your solution?' },
      { name: 'metrics', label: 'Success Metrics', type: 'textarea', placeholder: 'How will you measure impact?' }
    ]
  },
  {
    id: 'funder-intro',
    title: 'Funder Introduction',
    description: 'Craft personalized introductions to potential investors',
    icon: MessageSquare,
    category: 'Outreach',
    fields: [
      { name: 'funderName', label: 'Funder Name', type: 'text', placeholder: 'Name of the fund or investor' },
      { name: 'referral', label: 'Referral Source', type: 'text', placeholder: 'How did you learn about them?' },
      { name: 'alignment', label: 'Investment Alignment', type: 'textarea', placeholder: 'Why are you a good fit for their portfolio?' },
      { name: 'ask', label: 'Specific Ask', type: 'text', placeholder: 'What are you requesting?' }
    ]
  },
  {
    id: 'follow-up-email',
    title: 'Follow-up Email',
    description: 'Professional follow-up emails after meetings',
    icon: Mail,
    category: 'Communication',
    fields: [
      { name: 'recipient', label: 'Recipient Name', type: 'text', placeholder: 'Who are you following up with?' },
      { name: 'meetingDate', label: 'Meeting Date', type: 'date' },
      { name: 'keyPoints', label: 'Key Discussion Points', type: 'textarea', placeholder: 'What were the main topics discussed?' },
      { name: 'nextSteps', label: 'Next Steps', type: 'textarea', placeholder: 'What actions were agreed upon?' }
    ]
  },
  {
    id: 'pitch-talking-points',
    title: 'Pitch Talking Points',
    description: 'Key talking points for investor presentations',
    icon: Presentation,
    category: 'Pitch Preparation',
    fields: [
      { name: 'stage', label: 'Funding Stage', type: 'select', options: ['Pre-Seed', 'Seed', 'Series A', 'Series B'] },
      { name: 'industry', label: 'Industry', type: 'text', placeholder: 'Your industry vertical' },
      { name: 'traction', label: 'Key Traction Metrics', type: 'textarea', placeholder: 'Revenue, users, partnerships, etc.' },
      { name: 'competition', label: 'Competitive Advantage', type: 'textarea', placeholder: 'What sets you apart?' }
    ]
  }
]

const mockMessages = [
  {
    id: '1',
    type: 'user',
    content: 'Help me write an impact statement for our climate tech startup',
    timestamp: '2024-02-15T10:00:00Z'
  },
  {
    id: '2',
    type: 'assistant',
    content: `I'd be happy to help you craft a compelling impact statement for your climate tech startup. Here's a structured approach:

**Problem Statement:**
Climate change represents one of the most pressing challenges of our time, with carbon emissions reaching record highs and limited scalable solutions for [specific problem your startup addresses].

**Your Solution:**
[Your startup name] addresses this challenge by [brief description of your technology/approach], which enables [specific outcome].

**Target Impact:**
Our solution directly benefits [target audience] by [specific benefits]. At scale, we project [quantifiable environmental impact].

**Success Metrics:**
- Carbon emissions reduced: [specific targets]
- [Other relevant KPIs]
- Market penetration goals: [specific numbers]

Would you like me to customize this further with your specific details?`,
    timestamp: '2024-02-15T10:01:00Z'
  }
]

const suggestedPrompts = [
  'Summarize my recent investor meeting',
  'Draft a grant application introduction',
  'Create follow-up email templates',
  'Generate talking points for my pitch',
  'Write an executive summary',
  'Polish my impact statement'
]

export default function AIAssistant() {
  const [activeTab, setActiveTab] = useState('chat')
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState(mockMessages)
  const [isGenerating, setIsGenerating] = useState(false)
  const [templateForm, setTemplateForm] = useState<Record<string, string>>({})

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: chatInput,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setChatInput('')
    setIsGenerating(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: 'I understand you want help with that. Let me generate a response for you...\n\nThis is a simulated AI response that would provide helpful content based on your request.',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsGenerating(false)
    }, 1500)
  }

  const handleTemplateGenerate = () => {
    setIsGenerating(true)
    // Simulate template generation
    setTimeout(() => {
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center space-x-2">
              <Bot className="w-6 h-6" />
              <span>AI Assistant</span>
            </h1>
            <p className="text-muted-foreground">
              Generate content and get help with your funding applications
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">
              GPT-4 Turbo
            </Badge>
            <Badge variant="secondary">
              500 tokens remaining
            </Badge>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="border-b border-border px-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="flex-1 overflow-hidden m-0">
            <div className="h-full flex">
              {/* Chat Area */}
              <div className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex space-x-3",
                        message.type === 'user' ? "justify-end" : "justify-start"
                      )}
                    >
                      {message.type === 'assistant' && (
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                      <div className={cn(
                        "max-w-2xl p-4 rounded-lg",
                        message.type === 'user' 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted"
                      )}>
                        <div className="prose prose-sm max-w-none">
                          {message.content.split('\n').map((line, index) => (
                            <p key={index} className={cn(
                              message.type === 'user' ? "text-primary-foreground" : "text-foreground",
                              line.startsWith('**') ? "font-semibold" : ""
                            )}>
                              {line.replace(/\*\*/g, '')}
                            </p>
                          ))}
                        </div>
                        {message.type === 'assistant' && (
                          <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-border">
                            <Button variant="ghost" size="sm">
                              <Copy className="w-4 h-4 mr-1" />
                              Copy
                            </Button>
                            <Button variant="ghost" size="sm">
                              <RotateCcw className="w-4 h-4 mr-1" />
                              Regenerate
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Save className="w-4 h-4 mr-1" />
                              Save
                            </Button>
                          </div>
                        )}
                      </div>
                      {message.type === 'user' && (
                        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                  
                  {isGenerating && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex space-x-3"
                    >
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <div className="animate-spin">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <span className="text-sm">Generating response...</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Suggested Prompts */}
                <div className="border-t border-border p-4">
                  <div className="mb-3">
                    <span className="text-sm font-medium text-muted-foreground">Suggested prompts:</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {suggestedPrompts.map((prompt, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => setChatInput(prompt)}
                        className="text-xs"
                      >
                        {prompt}
                      </Button>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="flex space-x-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask me anything about your funding journey..."
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      disabled={isGenerating}
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!chatInput.trim() || isGenerating}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Context Panel */}
              <div className="w-80 border-l border-border p-6">
                <h3 className="font-medium mb-4">Context</h3>
                <div className="space-y-3">
                  <Card className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Current Opportunity</span>
                      <Button variant="ghost" size="sm">Include</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">TechStars Application - Due in 3 days</p>
                  </Card>
                  <Card className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Recent Meeting</span>
                      <Button variant="ghost" size="sm">Include</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">VC Partners - Yesterday's pitch</p>
                  </Card>
                  <Card className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Company Profile</span>
                      <Button variant="ghost" size="sm">Include</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Climate tech startup profile</p>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="templates" className="flex-1 overflow-hidden m-0">
            <div className="h-full flex">
              {/* Template List */}
              <div className="w-80 border-r border-border p-6 overflow-y-auto">
                <h3 className="font-medium mb-4">Template Library</h3>
                <div className="space-y-3">
                  {templates.map((template) => {
                    const Icon = template.icon
                    return (
                      <Card
                        key={template.id}
                        className={cn(
                          "cursor-pointer transition-colors",
                          selectedTemplate.id === template.id ? "border-primary bg-primary/5" : "hover:bg-accent/50"
                        )}
                        onClick={() => setSelectedTemplate(template)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 bg-primary/10 rounded-md">
                              <Icon className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm">{template.title}</h4>
                              <p className="text-xs text-muted-foreground mt-1">
                                {template.description}
                              </p>
                              <Badge variant="outline" className="mt-2 text-xs">
                                {template.category}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>

              {/* Template Form & Preview */}
              <div className="flex-1 grid grid-cols-2">
                {/* Form */}
                <div className="p-6 overflow-y-auto">
                  <div className="mb-6">
                    <h3 className="font-medium text-lg mb-2">{selectedTemplate.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedTemplate.description}</p>
                  </div>

                  <div className="space-y-4">
                    {selectedTemplate.fields.map((field) => (
                      <div key={field.name}>
                        <label className="text-sm font-medium block mb-2">
                          {field.label}
                        </label>
                        {field.type === 'textarea' ? (
                          <Textarea
                            placeholder={field.placeholder}
                            value={templateForm[field.name] || ''}
                            onChange={(e) => setTemplateForm(prev => ({
                              ...prev,
                              [field.name]: e.target.value
                            }))}
                            rows={3}
                          />
                        ) : field.type === 'select' ? (
                          <select className="w-full p-2 border border-input rounded-md bg-background">
                            <option value="">Select {field.label}</option>
                            {field.options?.map(option => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <Input
                            type={field.type}
                            placeholder={field.placeholder}
                            value={templateForm[field.name] || ''}
                            onChange={(e) => setTemplateForm(prev => ({
                              ...prev,
                              [field.name]: e.target.value
                            }))}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <Button 
                      onClick={handleTemplateGenerate}
                      disabled={isGenerating}
                      className="w-full"
                    >
                      {isGenerating ? (
                        <>
                          <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Content
                        </>
                      )}
                    </Button>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Save className="w-4 h-4 mr-1" />
                        Save Draft
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div className="border-l border-border p-6 bg-muted/20">
                  <div className="mb-4">
                    <h3 className="font-medium mb-2">Live Preview</h3>
                    <p className="text-sm text-muted-foreground">
                      Your generated content will appear here
                    </p>
                  </div>

                  <div className="bg-background border border-border rounded-lg p-4 min-h-96">
                    {isGenerating ? (
                      <div className="flex items-center justify-center h-32">
                        <Sparkles className="w-6 h-6 animate-spin text-primary" />
                      </div>
                    ) : (
                      <div className="text-muted-foreground text-sm">
                        Fill out the form and click "Generate Content" to see your AI-generated content here.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
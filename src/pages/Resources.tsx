import { useState } from 'react'
import { Filter, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

const resourceTypes = [
  'All Resources',
  'Funding & Investment',
  'Legal & Compliance',
  'Marketing & Sales',
  'Product Development',
  'Operations & Management',
  'HR & Talent',
  'Technology & Tools'
]

const resources = [
  {
    id: 1,
    title: 'Startup Funding Guide',
    description: 'Complete guide to securing funding for your startup',
    type: 'Funding & Investment',
    category: 'Guide',
    tags: ['funding', 'investment', 'vc']
  },
  {
    id: 2,
    title: 'Legal Checklist for Startups',
    description: 'Essential legal requirements and documentation for new businesses',
    type: 'Legal & Compliance',
    category: 'Checklist',
    tags: ['legal', 'compliance', 'documentation']
  },
  {
    id: 3,
    title: 'Growth Marketing Playbook',
    description: 'Proven strategies to scale your startup marketing efforts',
    type: 'Marketing & Sales',
    category: 'Playbook',
    tags: ['marketing', 'growth', 'sales']
  },
  {
    id: 4,
    title: 'MVP Development Framework',
    description: 'Step-by-step framework to build your minimum viable product',
    type: 'Product Development',
    category: 'Framework',
    tags: ['mvp', 'development', 'product']
  },
  {
    id: 5,
    title: 'Startup Tools Directory',
    description: 'Curated list of essential tools for startup operations',
    type: 'Technology & Tools',
    category: 'Directory',
    tags: ['tools', 'software', 'productivity']
  },
  {
    id: 6,
    title: 'Hiring Best Practices',
    description: 'Guide to building your startup team effectively',
    type: 'HR & Talent',
    category: 'Guide',
    tags: ['hiring', 'team', 'hr']
  }
]

export default function Resources() {
  const [selectedType, setSelectedType] = useState('All Resources')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const filteredResources = resources.filter(resource => {
    if (selectedType !== 'All Resources' && resource.type !== selectedType) {
      return false
    }
    if (categoryFilter !== 'all' && resource.category.toLowerCase() !== categoryFilter) {
      return false
    }
    return true
  })

  return (
    <div className="flex flex-col h-full">
      {/* Top Bar */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-semibold text-foreground">Resources</h1>
            
            {/* Resource Type Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  {selectedType}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {resourceTypes.map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={selectedType === type ? 'bg-accent' : ''}
                  >
                    {type}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-3">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-32">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="guide">Guide</SelectItem>
                <SelectItem value="checklist">Checklist</SelectItem>
                <SelectItem value="playbook">Playbook</SelectItem>
                <SelectItem value="framework">Framework</SelectItem>
                <SelectItem value="directory">Directory</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="title">Title A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {resource.description}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="ml-2 shrink-0">
                    {resource.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  {resource.type}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No resources found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
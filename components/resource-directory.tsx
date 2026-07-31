"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Star,
  MapPin,
  Phone,
  Globe,
  Clock,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Home,
  UtensilsCrossed,
  DollarSign,
  Briefcase,
  GraduationCap,
  Users,
  Vote,
  Heart,
  Filter,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

// Resource categories matching community groups
const categories = [
  { id: "all", label: "All Resources", icon: Search, color: "bg-muted" },
  { id: "housing", label: "Housing", icon: Home, color: "bg-terracotta-500" },
  { id: "food", label: "Food Access", icon: UtensilsCrossed, color: "bg-terracotta-700" },
  { id: "financial", label: "Financial Aid", icon: DollarSign, color: "bg-sand-900" },
  { id: "jobs", label: "Jobs & Training", icon: Briefcase, color: "bg-sage-700" },
  { id: "education", label: "Education", icon: GraduationCap, color: "bg-terracotta-900" },
  { id: "family", label: "Family Services", icon: Users, color: "bg-pink-500" },
  { id: "civic", label: "Civic & Voting", icon: Vote, color: "bg-terracotta-600" },
  { id: "health", label: "Healthcare", icon: Heart, color: "bg-sand-600" },
]

// Mock resources with community feedback
const mockResources = [
  {
    id: "1",
    name: "Northside Community Food Bank",
    category: "food",
    description: "Provides free groceries and hot meals to families in need. No documentation required.",
    address: "1234 Main Street, Suite 100",
    phone: "(555) 123-4567",
    website: "https://example.com",
    hours: "Mon-Fri 9am-5pm, Sat 10am-2pm",
    verified: true,
    rating: 4.6,
    totalRatings: 128,
    usersCount: 342,
    helpfulCount: 89,
    notHelpfulCount: 12,
    tags: ["No ID required", "Walk-in welcome", "Multilingual staff"],
    comments: [
      {
        id: "c1",
        author: "Maria G.",
        avatar: "M",
        date: "2 days ago",
        content: "Very helpful staff! They gave us enough food for the whole week and even had baby formula.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Food Access",
      },
      {
        id: "c2",
        author: "James T.",
        avatar: "J",
        date: "1 week ago",
        content: "The line can get long on Saturdays, I recommend going early. But the volunteers are very kind.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Food Access",
      },
      {
        id: "c3",
        author: "Anonymous",
        avatar: "A",
        date: "2 weeks ago",
        content: "They helped me fill out SNAP application forms too. Really went above and beyond.",
        helpful: true,
        linkedFromCommunity: false,
      },
    ],
  },
  {
    id: "2",
    name: "Housing Assistance Program",
    category: "housing",
    description: "Emergency rental assistance and eviction prevention services for qualifying residents.",
    address: "456 Oak Avenue",
    phone: "(555) 234-5678",
    website: "https://example.com",
    hours: "Mon-Thu 8am-6pm",
    verified: true,
    rating: 4.2,
    totalRatings: 85,
    usersCount: 189,
    helpfulCount: 67,
    notHelpfulCount: 18,
    tags: ["Income verification required", "Appointment needed", "Spanish available"],
    comments: [
      {
        id: "c4",
        author: "David L.",
        avatar: "D",
        date: "3 days ago",
        content: "Saved my family from eviction. The process took about 3 weeks but they covered 2 months of rent.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Housing Help",
      },
      {
        id: "c5",
        author: "Sarah M.",
        avatar: "S",
        date: "1 week ago",
        content: "Bring all your documents the first visit - pay stubs, lease, landlord contact. It speeds things up.",
        helpful: true,
        linkedFromCommunity: false,
      },
    ],
  },
  {
    id: "3",
    name: "Workforce Development Center",
    category: "jobs",
    description: "Free job training, resume help, interview coaching, and job placement services.",
    address: "789 Career Blvd",
    phone: "(555) 345-6789",
    website: "https://example.com",
    hours: "Mon-Fri 8am-5pm",
    verified: true,
    rating: 4.8,
    totalRatings: 156,
    usersCount: 523,
    helpfulCount: 142,
    notHelpfulCount: 8,
    tags: ["Free training", "Job placement", "Computer classes"],
    comments: [
      {
        id: "c6",
        author: "Michael R.",
        avatar: "M",
        date: "5 days ago",
        content: "Got my forklift certification here for free! Found a warehouse job within 2 weeks paying $18/hr.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Jobs & Training",
      },
    ],
  },
  {
    id: "4",
    name: "County Voter Registration Office",
    category: "civic",
    description: "Register to vote, update your registration, find your polling place, and get voting information.",
    address: "100 Civic Center Drive",
    phone: "(555) 456-7890",
    website: "https://example.com",
    hours: "Mon-Fri 8:30am-4:30pm",
    verified: true,
    rating: 4.4,
    totalRatings: 67,
    usersCount: 156,
    helpfulCount: 54,
    notHelpfulCount: 6,
    tags: ["Same-day registration", "Mail-in ballots", "Accessible"],
    comments: [
      {
        id: "c7",
        author: "Elena P.",
        avatar: "E",
        date: "1 day ago",
        content: "Registered for the first time as a new citizen. Staff was patient and explained everything clearly.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Civic & Voting",
      },
    ],
  },
  {
    id: "5",
    name: "Community Health Clinic",
    category: "health",
    description: "Sliding scale medical and dental services. No one turned away for inability to pay.",
    address: "321 Wellness Way",
    phone: "(555) 567-8901",
    website: "https://example.com",
    hours: "Mon-Sat 7am-7pm",
    verified: true,
    rating: 4.5,
    totalRatings: 203,
    usersCount: 487,
    helpfulCount: 178,
    notHelpfulCount: 15,
    tags: ["Sliding scale", "Walk-ins accepted", "Dental services"],
    comments: [
      {
        id: "c8",
        author: "Rosa A.",
        avatar: "R",
        date: "4 days ago",
        content: "Affordable care when I had no insurance. They also helped me apply for Medicaid.",
        helpful: true,
        linkedFromCommunity: false,
      },
    ],
  },
  {
    id: "6",
    name: "Family Resource Center",
    category: "family",
    description: "Parenting classes, childcare assistance, after-school programs, and family counseling.",
    address: "567 Family Lane",
    phone: "(555) 678-9012",
    website: "https://example.com",
    hours: "Mon-Fri 8am-6pm",
    verified: true,
    rating: 4.7,
    totalRatings: 94,
    usersCount: 278,
    helpfulCount: 86,
    notHelpfulCount: 4,
    tags: ["Childcare help", "Parenting classes", "Youth programs"],
    comments: [
      {
        id: "c9",
        author: "Tanya W.",
        avatar: "T",
        date: "1 week ago",
        content: "The after-school program is amazing. My kids love it and I can work without worrying.",
        helpful: true,
        linkedFromCommunity: true,
        communityGroup: "Parents & Families",
      },
    ],
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= Math.round(rating)
              ? "fill-amber-400 text-sand-800"
              : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

function ResourceCard({
  resource,
  onRate,
}: {
  resource: typeof mockResources[0]
  onRate: (resourceId: string, helpful: boolean) => void
}) {
  const [showComments, setShowComments] = useState(false)
  const [userRating, setUserRating] = useState<boolean | null>(null)
  const category = categories.find((c) => c.id === resource.category)
  const CategoryIcon = category?.icon || Search

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0">
        {/* Header */}
        <div className="border-b border-border/50 bg-muted/30 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${category?.color} text-white`}
              >
                <CategoryIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{resource.name}</h3>
                  {resource.verified && (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <StarRating rating={resource.rating} />
                    <span className="font-medium">{resource.rating}</span>
                    <span>({resource.totalRatings})</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    <Users className="h-3 w-3" />
                    <span>{resource.usersCount.toLocaleString()} using this</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <p className="text-sm text-muted-foreground">{resource.description}</p>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {resource.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Contact Info */}
          <div className="mt-4 grid gap-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{resource.address}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 shrink-0" />
              <span>{resource.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{resource.hours}</span>
            </div>
          </div>

          {/* Rating Section */}
          <div className="mt-4 rounded-lg border border-border/50 bg-muted/20 p-3">
            <p className="text-sm font-medium text-foreground">Was this resource helpful?</p>
            <div className="mt-2 flex items-center gap-4">
              <button
                onClick={() => {
                  setUserRating(true)
                  onRate(resource.id, true)
                }}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  userRating === true
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <ThumbsUp className="h-4 w-4" />
                <span>Yes ({resource.helpfulCount + (userRating === true ? 1 : 0)})</span>
              </button>
              <button
                onClick={() => {
                  setUserRating(false)
                  onRate(resource.id, false)
                }}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  userRating === false
                    ? "bg-destructive text-destructive-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <ThumbsDown className="h-4 w-4" />
                <span>No ({resource.notHelpfulCount + (userRating === false ? 1 : 0)})</span>
              </button>
            </div>
          </div>

          {/* Comments Toggle */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="mt-4 flex w-full items-center justify-between rounded-lg bg-muted/30 px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/50"
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>Community Feedback ({resource.comments.length})</span>
            </div>
            {showComments ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {/* Comments Section */}
          {showComments && (
            <div className="mt-3 space-y-3">
              {resource.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="rounded-lg border border-border/50 bg-background p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {comment.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{comment.author}</p>
                        <p className="text-xs text-muted-foreground">{comment.date}</p>
                      </div>
                    </div>
                    {comment.linkedFromCommunity && (
                      <Badge variant="outline" className="shrink-0 text-xs">
                        From {comment.communityGroup}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{comment.content}</p>
                  {comment.helpful && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-primary">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Found this helpful</span>
                    </div>
                  )}
                </div>
              ))}

              {/* Link to Community */}
              <Link
                href="/community"
                className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Join the conversation in Community</span>
              </Link>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border/50 bg-muted/20 px-4 py-3">
          <Button variant="outline" size="sm" asChild>
            <a href={resource.website} target="_blank" rel="noopener noreferrer">
              <Globe className="mr-2 h-4 w-4" />
              Visit Website
            </a>
          </Button>
          <Button size="sm" asChild>
            <Link href={`/pathway?ask=Tell me about ${encodeURIComponent(resource.name)}`}>
              Ask AI about this
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ResourceDirectory() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const filteredResources = mockResources.filter((resource) => {
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleRate = (resourceId: string, helpful: boolean) => {
    console.log(`Rated resource ${resourceId} as ${helpful ? "helpful" : "not helpful"}`)
    // In production, this would send to API
  }

  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold text-foreground">Resource Directory</h1>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/community">
              <Users className="mr-2 h-4 w-4" />
              Community
            </Link>
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Search and Filter Bar */}
        <div className="mb-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="shrink-0 lg:hidden"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          {/* Category Pills - Mobile */}
          <div className={`flex-wrap gap-2 ${showFilters ? "flex" : "hidden"} lg:hidden`}>
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar - Desktop */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-20 space-y-1">
              <p className="mb-3 text-sm font-medium text-muted-foreground">Categories</p>
              {categories.map((category) => {
                const Icon = category.icon
                const count =
                  category.id === "all"
                    ? mockResources.length
                    : mockResources.filter((r) => r.category === category.id).length
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{category.label}</span>
                    </div>
                    <span className="text-xs">{count}</span>
                  </button>
                )
              })}

              {/* Info Box */}
              <div className="mt-6 rounded-lg border border-border/50 bg-muted/30 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Community Powered</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Ratings and comments come from real community members who have used these resources.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filteredResources.length} resource{filteredResources.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="grid gap-4">
              {filteredResources.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border py-12 text-center">
                  <Search className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-3 text-sm font-medium text-foreground">No resources found</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Try adjusting your search or filters
                  </p>
                </div>
              ) : (
                filteredResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} onRate={handleRate} />
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

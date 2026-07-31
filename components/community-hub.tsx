"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Home, 
  Utensils, 
  DollarSign, 
  Vote,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  Search,
  Bell,
  BookOpen,
  Briefcase,
  Baby,
  GraduationCap,
  X,
  Clock,
  TrendingUp,
  CheckCircle2,
  Calendar,
  Music,
  Palette,
  Dumbbell,
  Sparkles,
  ChevronRight,
  CalendarDays
} from "lucide-react"
import Link from "next/link"

// Community groups
const groups = [
  { id: "all", name: "All Posts", icon: Users, color: "bg-primary/10 text-primary", count: 156 },
  { id: "housing", name: "Housing Help", icon: Home, color: "bg-terracotta-100 text-terracotta-700", count: 42 },
  { id: "food", name: "Food Access", icon: Utensils, color: "bg-sage-100 text-sage-800", count: 38 },
  { id: "financial", name: "Financial Aid", icon: DollarSign, color: "bg-terracotta-200 text-terracotta-800", count: 31 },
  { id: "jobs", name: "Jobs & Training", icon: Briefcase, color: "bg-sage-200 text-sage-900", count: 24 },
  { id: "education", name: "Education", icon: GraduationCap, color: "bg-pink-500/10 text-pink-600", count: 18 },
  { id: "parents", name: "Parents & Families", icon: Baby, color: "bg-sand-200 text-sand-800", count: 22 },
  { id: "civic", name: "Civic & Voting", icon: Vote, color: "bg-terracotta-100 text-terracotta-800", count: 15 },
]

// Mock posts data
const allPosts = [
  {
    id: 1,
    groupId: "housing",
    author: "Maria T.",
    avatar: "MT",
    timeAgo: "2 hours ago",
    content: "Just found out about the Emergency Rental Assistance Program through AVENUE. They helped me apply and I got approved within 2 weeks. If you're behind on rent, don't wait - the deadline is coming up!",
    likes: 34,
    comments: 12,
    isVerified: true,
    tag: "Resource Found",
  },
  {
    id: 2,
    groupId: "food",
    author: "James K.",
    avatar: "JK",
    timeAgo: "4 hours ago",
    content: "Does anyone know if the mobile food pantry is still coming to Eastside on Thursdays? I went last week but no one was there.",
    likes: 8,
    comments: 15,
    tag: "Question",
  },
  {
    id: 3,
    groupId: "financial",
    author: "Linda R.",
    avatar: "LR",
    timeAgo: "6 hours ago",
    content: "PSA: The free tax prep site at MLK Library is open until April 15th. They helped me file and I'm getting $2,400 back that I didn't even know I qualified for (EITC). Bring your ID, W2s, and last year's return if you have it.",
    likes: 67,
    comments: 23,
    isVerified: true,
    tag: "Resource Found",
  },
  {
    id: 4,
    groupId: "jobs",
    author: "Devon M.",
    avatar: "DM",
    timeAgo: "8 hours ago",
    content: "The city is hiring for summer youth jobs - $18/hr for ages 16-24. Applications close next Friday. I can help anyone who needs help with the online form, just reply here.",
    likes: 45,
    comments: 31,
    tag: "Opportunity",
  },
  {
    id: 5,
    groupId: "housing",
    author: "Angela W.",
    avatar: "AW",
    timeAgo: "12 hours ago",
    content: "Landlord is trying to raise rent by 15% with only 30 days notice. Is this even legal? I've been here 3 years and always paid on time. Feeling so stressed.",
    likes: 28,
    comments: 42,
    tag: "Need Help",
  },
  {
    id: 6,
    groupId: "parents",
    author: "Rosa G.",
    avatar: "RG",
    timeAgo: "1 day ago",
    content: "Head Start enrollment is open for fall! Free preschool for kids 3-5, and they also help with healthcare and nutrition. Changed my daughter's life. Link in AVENUE's resource search.",
    likes: 52,
    comments: 18,
    isVerified: true,
    tag: "Resource Found",
  },
  {
    id: 7,
    groupId: "civic",
    author: "Marcus J.",
    avatar: "MJ",
    timeAgo: "1 day ago",
    content: "Reminder: City council meeting tomorrow at 6pm about the new bus routes. They're planning to cut the #42 line which a lot of us depend on. Show up if you can, or submit written comment online.",
    likes: 89,
    comments: 34,
    tag: "Action Needed",
  },
  {
    id: 8,
    groupId: "education",
    author: "Keisha B.",
    avatar: "KB",
    timeAgo: "2 days ago",
    content: "Just finished the free coding bootcamp through the library system. 12 weeks, completely free, and they even gave us laptops to keep. Now interviewing for tech support jobs. Never thought I could do this at 45!",
    likes: 124,
    comments: 47,
    isVerified: true,
    tag: "Win",
  },
  {
    id: 9,
    groupId: "food",
    author: "Tom H.",
    avatar: "TH",
    timeAgo: "2 days ago",
    content: "The community garden on Oak Street has plots available. $20 for the whole season and they provide seeds and tools. Great way to grow your own food and meet neighbors.",
    likes: 38,
    comments: 11,
    tag: "Opportunity",
  },
]

// Upcoming events
const upcomingEvents = [
  {
    id: 1,
    title: "Free Tax Prep Clinic",
    date: "Sat, Apr 12",
    time: "10am - 3pm",
    location: "MLK Community Library",
    category: "resource",
    icon: DollarSign,
    color: "bg-terracotta-200 text-terracotta-800 border-terracotta-400",
    attendees: 45,
    description: "Free tax filing help for households earning under $60k. Bring your ID, W2s, and last year's return.",
  },
  {
    id: 2,
    title: "Community Block Party",
    date: "Sun, Apr 13",
    time: "2pm - 6pm",
    location: "Eastside Park",
    category: "fun",
    icon: Music,
    color: "bg-pink-500/10 text-pink-600 border-pink-500/20",
    attendees: 128,
    description: "Live music, food trucks, kids activities, and a chance to meet your neighbors!",
  },
  {
    id: 3,
    title: "Know Your Rights Workshop",
    date: "Mon, Apr 14",
    time: "6pm - 8pm",
    location: "Community Center Rm 201",
    category: "resource",
    icon: Home,
    color: "bg-terracotta-100 text-terracotta-700 border-terracotta-300",
    attendees: 32,
    description: "Learn about tenant rights, eviction protections, and how to handle landlord disputes.",
  },
  {
    id: 4,
    title: "Community Art Night",
    date: "Wed, Apr 16",
    time: "5pm - 8pm",
    location: "Oak Street Gallery",
    category: "fun",
    icon: Palette,
    color: "bg-sage-200 text-sage-900 border-sage-400",
    attendees: 56,
    description: "Free art supplies provided. All skill levels welcome. Bring the family!",
  },
  {
    id: 5,
    title: "Job Fair & Resume Help",
    date: "Thu, Apr 17",
    time: "9am - 2pm",
    location: "Convention Center Hall B",
    category: "resource",
    icon: Briefcase,
    color: "bg-sage-100 text-sage-800 border-sage-300",
    attendees: 89,
    description: "50+ employers hiring on the spot. Free professional headshots and resume printing.",
  },
  {
    id: 6,
    title: "Outdoor Yoga in the Park",
    date: "Sat, Apr 19",
    time: "8am - 9am",
    location: "Riverside Park",
    category: "fun",
    icon: Dumbbell,
    color: "bg-sage-200 text-sage-800 border-sage-400",
    attendees: 34,
    description: "Free weekly yoga class. Mats provided. All levels welcome.",
  },
  {
    id: 7,
    title: "Food Pantry Distribution",
    date: "Sat, Apr 19",
    time: "10am - 1pm",
    location: "First Baptist Church",
    category: "resource",
    icon: Utensils,
    color: "bg-sand-200 text-sand-800 border-sand-400",
    attendees: 0,
    description: "Fresh produce, canned goods, and essentials. No ID required, walk-ins welcome.",
  },
  {
    id: 8,
    title: "Voter Registration Drive",
    date: "Mon, Apr 21",
    time: "11am - 7pm",
    location: "Multiple Locations",
    category: "resource",
    icon: Vote,
    color: "bg-terracotta-100 text-terracotta-800 border-terracotta-400",
    attendees: 0,
    description: "Register to vote or update your registration. Bilingual assistance available.",
  },
]

const eventCategoryFilters = [
  { id: "all", label: "All Events", icon: CalendarDays },
  { id: "resource", label: "Resources & Help", icon: Sparkles },
  { id: "fun", label: "Fun & Social", icon: Music },
]

const tagStyles: Record<string, string> = {
  "Resource Found": "bg-sage-100 text-sage-800 border-sage-300",
  "Question": "bg-terracotta-200 text-terracotta-800 border-terracotta-400",
  "Need Help": "bg-terracotta-100 text-terracotta-700 border-terracotta-300",
  "Opportunity": "bg-sage-200 text-sage-900 border-sage-400",
  "Action Needed": "bg-terracotta-100 text-terracotta-800 border-terracotta-400",
  "Win": "bg-primary/10 text-primary border-primary/20",
}

export function CommunityHub() {
  const [selectedGroup, setSelectedGroup] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [showNewPost, setShowNewPost] = useState(false)
  const [newPostContent, setNewPostContent] = useState("")
  const [newPostGroup, setNewPostGroup] = useState("housing")
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())
  const [activeTab, setActiveTab] = useState<"posts" | "events">("posts")
  const [eventCategory, setEventCategory] = useState("all")
  const [rsvpEvents, setRsvpEvents] = useState<Set<number>>(new Set())

  const filteredPosts = allPosts.filter(post => {
    const matchesGroup = selectedGroup === "all" || post.groupId === selectedGroup
    const matchesSearch = searchQuery === "" || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGroup && matchesSearch
  })

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const selectedGroupData = groups.find(g => g.id === selectedGroup)

  const filteredEvents = upcomingEvents.filter(event => {
    return eventCategory === "all" || event.category === eventCategory
  })

  const toggleRsvp = (eventId: number) => {
    setRsvpEvents(prev => {
      const newSet = new Set(prev)
      if (newSet.has(eventId)) {
        newSet.delete(eventId)
      } else {
        newSet.add(eventId)
      }
      return newSet
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">AVENUE</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2">
              <Bell className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">Notifications</span>
            </Button>
            <Button size="sm" className="gap-2" onClick={() => setShowNewPost(true)}>
              <Plus className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">New Post</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar - Groups */}
          <aside className="lg:w-64 lg:shrink-0">
            <div className="lg:sticky lg:top-20">
              {/* Location indicator */}
              <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Oakland, CA</span>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-primary hover:bg-transparent">
                  Change
                </Button>
              </div>

              <h2 className="mb-3 text-sm font-semibold text-foreground">Community Groups</h2>
              
              <nav className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {groups.map((group) => {
                  const isSelected = selectedGroup === group.id
                  return (
                    <button
                      key={group.id}
                      onClick={() => setSelectedGroup(group.id)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all ${
                        isSelected 
                          ? "bg-primary/10 text-primary font-medium" 
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${group.color}`}>
                        <group.icon className="h-4 w-4" />
                      </div>
                      <span className="hidden lg:inline">{group.name}</span>
                      <span className="lg:hidden">{group.name.split(" ")[0]}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {group.count}
                      </Badge>
                    </button>
                  )
                })}
              </nav>

              {/* Quick stats */}
              <div className="mt-6 hidden rounded-xl border border-border bg-card p-4 lg:block">
                <h3 className="text-sm font-semibold text-foreground">This Week</h3>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">New posts</span>
                    <span className="font-medium text-foreground">47</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">People helped</span>
                    <span className="font-medium text-foreground">156</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Resources shared</span>
                    <span className="font-medium text-foreground">28</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1">
            {/* Tabs for Posts / Events */}
            <div className="mb-6 flex gap-1 rounded-lg border border-border bg-muted/50 p-1">
              <button
                onClick={() => setActiveTab("posts")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === "posts"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                Community Posts
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === "events"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Upcoming Events
              </button>
            </div>

            {/* Search and filter bar - Posts */}
            {activeTab === "posts" && (
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Trending
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Clock className="h-4 w-4" />
                  Recent
                </Button>
              </div>
            </div>
            )}

            {/* Posts Tab Content */}
            {activeTab === "posts" && (
              <>
                {/* Group header */}
                {selectedGroupData && selectedGroup !== "all" && (
                  <div className="mb-6 rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${selectedGroupData.color}`}>
                        <selectedGroupData.icon className="h-7 w-7" />
                      </div>
                      <div className="flex-1">
                        <h1 className="text-xl font-bold text-foreground">{selectedGroupData.name}</h1>
                        <p className="text-sm text-muted-foreground">
                          {selectedGroupData.count} posts from your community
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Bell className="mr-2 h-4 w-4" />
                        Follow
                      </Button>
                    </div>
                  </div>
                )}

                {/* Posts */}
                <div className="space-y-4">
                  {filteredPosts.map((post) => {
                    const group = groups.find(g => g.id === post.groupId)
                    const isLiked = likedPosts.has(post.id)
                    
                    return (
                      <article
                        key={post.id}
                        className="rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/20 hover:shadow-sm"
                      >
                        {/* Post header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border border-border">
                              <AvatarFallback className="bg-muted text-sm font-medium">
                                {post.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{post.author}</span>
                                {post.isVerified && (
                                  <CheckCircle2 className="h-4 w-4 text-primary" />
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>{post.timeAgo}</span>
                                <span>in</span>
                                {group && (
                                  <button 
                                    onClick={() => setSelectedGroup(group.id)}
                                    className="flex items-center gap-1 font-medium text-foreground hover:text-primary"
                                  >
                                    <group.icon className="h-3.5 w-3.5" />
                                    {group.name}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline" className={tagStyles[post.tag] || ""}>
                            {post.tag}
                          </Badge>
                        </div>

                        {/* Post content */}
                        <p className="mt-4 leading-relaxed text-foreground">
                          {post.content}
                        </p>

                        {/* Post actions */}
                        <div className="mt-4 flex items-center gap-1 border-t border-border pt-4">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`gap-2 ${isLiked ? "text-terracotta-800" : ""}`}
                            onClick={() => toggleLike(post.id)}
                          >
                            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                            {post.likes + (isLiked ? 1 : 0)}
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2">
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2">
                            <Share2 className="h-4 w-4" />
                            Share
                          </Button>
                          <div className="flex-1" />
                          <Button variant="ghost" size="sm" className="gap-2 text-primary" asChild>
                            <Link href="/pathway">
                              <BookOpen className="h-4 w-4" />
                              Find resources
                            </Link>
                          </Button>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {filteredPosts.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border bg-muted/30 py-12 text-center">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <h3 className="mt-4 font-semibold text-foreground">No posts found</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Be the first to share in this group
                    </p>
                    <Button className="mt-4" onClick={() => setShowNewPost(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Create a post
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Events Tab Content */}
            {activeTab === "events" && (
              <>
                {/* Event category filters */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {eventCategoryFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setEventCategory(filter.id)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        eventCategory === filter.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                      }`}
                    >
                      <filter.icon className="h-4 w-4" />
                      {filter.label}
                    </button>
                  ))}
                </div>

                {/* Featured Event Banner */}
                <div className="mb-6 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-primary/10 to-accent/5">
                  <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                      <Music className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <Badge className="mb-2 bg-primary/20 text-primary hover:bg-primary/20">Featured Event</Badge>
                      <h2 className="text-xl font-bold text-foreground">Community Block Party</h2>
                      <p className="mt-1 text-muted-foreground">
                        Sun, Apr 13 at 2pm - Eastside Park
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Live music, food trucks, kids activities, and a chance to meet your neighbors!
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>128 going</span>
                      </div>
                      <Button className="gap-2">
                        <Calendar className="h-4 w-4" />
                        RSVP
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Events Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredEvents.map((event) => {
                    const isRsvp = rsvpEvents.has(event.id)
                    
                    return (
                      <article
                        key={event.id}
                        className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/20 hover:shadow-md"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${event.color}`}>
                            <event.icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <Badge 
                                  variant="outline" 
                                  className={`mb-2 text-xs ${
                                    event.category === "fun" 
                                      ? "border-pink-500/30 bg-pink-500/10 text-pink-600" 
                                      : "border-terracotta-400 bg-terracotta-200 text-terracotta-800"
                                  }`}
                                >
                                  {event.category === "fun" ? "Community Fun" : "Resource Event"}
                                </Badge>
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                  {event.title}
                                </h3>
                              </div>
                            </div>
                            
                            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-3.5 w-3.5" />
                                <span>{event.date} at {event.time}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>{event.location}</span>
                              </div>
                            </div>

                            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                              {event.description}
                            </p>

                            <div className="mt-4 flex items-center justify-between">
                              {event.attendees > 0 ? (
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <Users className="h-4 w-4" />
                                  <span>{event.attendees + (isRsvp ? 1 : 0)} going</span>
                                </div>
                              ) : (
                                <span className="text-sm text-muted-foreground">Open to all</span>
                              )}
                              <Button 
                                size="sm" 
                                variant={isRsvp ? "secondary" : "outline"}
                                onClick={() => toggleRsvp(event.id)}
                                className="gap-2"
                              >
                                {isRsvp ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4" />
                                    Going
                                  </>
                                ) : (
                                  <>
                                    <Plus className="h-4 w-4" />
                                    RSVP
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* View all link */}
                <div className="mt-6 text-center">
                  <Button variant="outline" className="gap-2">
                    View all upcoming events
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {/* New post modal */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Share with your community</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowNewPost(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-foreground">Post to</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {groups.filter(g => g.id !== "all").map((group) => (
                  <button
                    key={group.id}
                    onClick={() => setNewPostGroup(group.id)}
                    className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-all ${
                      newPostGroup === group.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    <group.icon className="h-3.5 w-3.5" />
                    {group.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Textarea
                placeholder="What's on your mind? Share a resource you found, ask a question, or let your community know what's happening..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="min-h-[150px] resize-none"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Your post will be visible to others in your area
              </p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowNewPost(false)}>
                  Cancel
                </Button>
                <Button disabled={!newPostContent.trim()}>
                  Post
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

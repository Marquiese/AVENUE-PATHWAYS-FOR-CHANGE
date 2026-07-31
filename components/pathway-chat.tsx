"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  Send, 
  MapPin, 
  Sparkles,
  Home,
  Vote,
  DollarSign,
  Utensils,
  HelpCircle,
  RefreshCw,
  AlertCircle,
  Bot,
  ArrowRight,
  Search,
  X,
  ExternalLink,
  PanelRightOpen,
  PanelRightClose,
  Loader2,
  FileText,
  Phone,
  Globe,
  Heart,
  Users
} from "lucide-react"
import Link from "next/link"

const suggestedTopics = [
  { icon: Home, label: "Housing help", prompt: "I'm struggling with my housing situation and don't know where to turn", delay: 0 },
  { icon: Utensils, label: "Food access", prompt: "I need help accessing food resources in my area", delay: 100 },
  { icon: Heart, label: "Mental health", prompt: "I'm looking for mental health support and counseling services", delay: 200 },
  { icon: Users, label: "Youth programs", prompt: "I'm looking for youth programs and activities for young people in my community", delay: 300 },
  { icon: HelpCircle, label: "Something else", prompt: "", delay: 400 },
]

// Demo responses for when AI is not available
const demoResponses: Record<string, string> = {
  housing: `I hear you, and I want you to know that housing challenges are something many people face - you're not alone in this.

Here's a pathway I've created for you:

**Step 1: Know Your Rights**
Every tenant has legal protections. In most areas, landlords must provide proper notice before rent increases or evictions. Contact your local tenant's rights hotline to understand what applies to you.

**Step 2: Emergency Housing Resources**
If you're facing immediate housing instability:
- Call 211 (dial 2-1-1) - they connect you to local housing assistance
- Search for "emergency rental assistance" + your city
- Contact local churches and community organizations

**Step 3: Financial Assistance Programs**
Many utility companies and local governments offer payment assistance:
- LIHEAP for utility bills
- Emergency Rental Assistance Program (ERAP)
- Local community action agencies

**Step 4: Build Your Support Network**
Would you like me to help you draft a letter to your landlord, or find specific resources in your area?

You have more options than you might think. Let's work through this together.`,

  food: `Thank you for reaching out. Food access is a basic need, and there are real pathways to help.

Here's your personalized pathway:

**Step 1: Immediate Food Access**
- Call 211 to find your nearest food pantry
- Many food banks don't require proof of income
- School districts often provide free meals for children

**Step 2: SNAP Benefits (Food Stamps)**
You may qualify for SNAP benefits:
- Apply online at your state's benefits website
- Processing typically takes 7-30 days
- Expedited processing available if you have very low income

**Step 3: Community Resources**
- Community fridges and mutual aid groups
- Church food programs (usually no membership required)
- Senior meal programs (if applicable)

**Step 4: Longer-term Food Security**
- WIC program for pregnant women and children under 5
- Farmers market voucher programs
- Community garden plots

Would you like help finding the specific application for SNAP in your area, or locating the nearest food pantry?`,

  voting: `I'm so glad you want to make your voice heard! Here's a clear pathway to get registered and ready to vote:

**Step 1: Check Your Registration Status**
Visit vote.org or your state's Secretary of State website to see if you're already registered.

**Step 2: Register to Vote**
- Most states allow online registration at vote.org
- You'll need: Name, address, date of birth, and state ID or last 4 digits of SSN
- Deadline: Check your state - some allow same-day registration

**Step 3: Find Your Polling Place**
- Your state's election website will show your assigned location
- Note: early voting locations may differ from Election Day locations

**Step 4: Prepare for Election Day**
- Check voter ID requirements for your state
- Look up sample ballots to research candidates beforehand
- Plan transportation - many areas offer free rides to polls

**Step 5: Know Your Rights**
- You can request time off work to vote
- If you're in line when polls close, you have the right to vote
- You can ask for help if you need it

Would you like me to help you find the specific registration link for your state?`,

  financial: `I understand financial stress can feel overwhelming. Let's break this down into manageable steps.

Here's your pathway to financial assistance:

**Step 1: Assess and Prioritize**
List your bills by urgency:
- Housing/rent (protects shelter)
- Utilities (many have hardship programs)
- Food (assistance available)
- Other bills

**Step 2: Utility Assistance**
- Call your utility companies directly - many have hardship programs
- Apply for LIHEAP (energy assistance)
- Ask about payment plans before disconnection

**Step 3: Government Assistance Programs**
You may qualify for:
- TANF (Temporary Assistance for Needy Families)
- Medicaid for healthcare
- Childcare assistance
- General assistance (varies by state)

**Step 4: Community Resources**
- Local community action agencies
- United Way (dial 211)
- Religious organizations often have emergency funds
- Mutual aid networks in your area

**Step 5: Long-term Stability**
- Free financial counseling through nonprofits
- Workforce development programs
- Benefits checkup at benefitscheckup.org

Which bills are most pressing right now? I can help you find the specific programs for your situation.`,

  mental: `Thank you for reaching out about mental health support. Taking this step shows real strength, and I want you to know that help is available.

Here's your pathway to mental health support:

**Step 1: Immediate Support (If You Need It Now)**
- National Suicide Prevention Lifeline: 988 (call or text)
- Crisis Text Line: Text HOME to 741741
- SAMHSA National Helpline: 1-800-662-4357 (free, confidential, 24/7)

**Step 2: Finding Affordable Counseling**
- Community Mental Health Centers offer sliding-scale fees
- Federally Qualified Health Centers (FQHCs) provide mental health services
- Open Path Collective offers therapy sessions for $30-$80
- Many therapists offer sliding scale - don't be afraid to ask

**Step 3: Insurance Options**
- Medicaid covers mental health services (apply at your state's benefits site)
- Marketplace plans must cover mental health
- If you have insurance, call the number on your card for in-network providers

**Step 4: Support Groups & Community**
- NAMI (National Alliance on Mental Illness) has free support groups
- Peer support groups at community centers
- Online communities like 7 Cups offer free emotional support

**Step 5: Self-Care Resources**
- Free apps like Headspace (limited), Insight Timer, and Woebot
- Library resources including audiobooks and wellness programs
- Community centers often offer free yoga, meditation, and wellness classes

Would you like help finding specific mental health providers in your area, or information about a particular type of support?`,

  youth: `It's wonderful that you're looking for programs to support young people in your community. There are many opportunities available.

Here's your pathway to youth programs:

**Step 1: After-School & Summer Programs**
- Boys & Girls Clubs of America - safe spaces with activities, tutoring, and mentorship
- YMCA/YWCA youth programs - sports, arts, leadership development
- Parks & Recreation departments - often free or low-cost programs
- 21st Century Community Learning Centers (through schools)

**Step 2: Mentorship & Leadership**
- Big Brothers Big Sisters - one-on-one mentoring
- 4-H Clubs - leadership, STEM, and life skills
- Junior Achievement - career readiness and financial literacy
- AmeriCorps youth programs for teens

**Step 3: Sports & Recreation**
- Police Athletic Leagues (PAL) - free sports leagues
- Little League, soccer leagues, and community sports
- Special Olympics for youth with intellectual disabilities
- School athletic programs and intramurals

**Step 4: Arts & Education**
- Free museum programs for youth
- Library summer reading programs and teen spaces
- Community music, art, and theater programs
- STEM clubs and coding programs (often free at libraries)

**Step 5: Support for At-Risk Youth**
- Youth job training programs (Job Corps for 16-24)
- Runaway/homeless youth services: National Runaway Safeline 1-800-786-2929
- Juvenile diversion programs
- Teen parenting support programs

**Step 6: College & Career Prep**
- Upward Bound and TRIO programs
- College application fee waivers
- SAT/ACT prep through Khan Academy (free)
- Community college dual enrollment programs

What age group are you looking for, and what types of activities interest them most? I can help narrow down the best fit.`,

  default: `Thank you for sharing that with me. I want to help you find a path forward.

Here's how I can help:

**Step 1: Understanding Your Situation**
Could you tell me a bit more about:
- What's the most urgent challenge you're facing?
- Have you been able to access any resources so far?
- Is there a specific deadline or timeframe you're working with?

**Step 2: Resources I Can Connect You To**
Based on what you've shared, I can help you find:
- Local assistance programs
- Government benefits you may qualify for
- Community organizations in your area
- Step-by-step guidance for applications

**Step 3: Building Your Pathway**
Once I understand more, I'll create a personalized pathway with:
- Clear, numbered steps
- Specific organizations and phone numbers
- Application tips and what to expect
- Follow-up support

You're taking an important step by reaching out. What would be most helpful to focus on first?`
}

// Demo search results
const demoSearchResults: Record<string, SearchResult[]> = {
  "food pantry": [
    { id: "1", title: "Find Your Local Food Bank", url: "https://www.feedingamerica.org/find-your-local-foodbank", description: "Feeding America network of 200+ food banks serving every community.", type: "website", phone: "1-800-771-2303" },
    { id: "2", title: "SNAP Benefits Application", url: "https://www.fns.usda.gov/snap/state-directory", description: "Apply for food stamps through your state's SNAP program.", type: "form" },
    { id: "3", title: "211 Food Resources", url: "https://www.211.org/get-help/food", description: "Dial 211 to connect with food assistance in your area.", type: "phone", phone: "211" },
  ],
  "housing assistance": [
    { id: "1", title: "Emergency Rental Assistance", url: "https://home.treasury.gov/policy-issues/coronavirus/assistance-for-state-local-and-tribal-governments/emergency-rental-assistance-program", description: "Federal program helping renters behind on rent and utilities.", type: "form" },
    { id: "2", title: "HUD Housing Counseling", url: "https://www.hud.gov/findacounselor", description: "Free housing counseling from HUD-approved agencies.", type: "website", phone: "1-800-569-4287" },
    { id: "3", title: "National Low Income Housing Coalition", url: "https://nlihc.org/rental-assistance", description: "State and local rental assistance programs database.", type: "website" },
  ],
  "voting registration": [
    { id: "1", title: "Vote.org - Register to Vote", url: "https://www.vote.org/register-to-vote/", description: "Check your status or register to vote in minutes.", type: "form" },
    { id: "2", title: "Find Your Polling Place", url: "https://www.vote.org/polling-place-locator/", description: "Locate where to vote on Election Day.", type: "website" },
    { id: "3", title: "State Voter ID Requirements", url: "https://www.vote.org/voter-id-laws/", description: "Know what ID you need to vote in your state.", type: "website" },
  ],
  "financial help": [
    { id: "1", title: "Benefits.gov", url: "https://www.benefits.gov/", description: "Find government benefits you may be eligible for.", type: "form" },
    { id: "2", title: "LIHEAP Energy Assistance", url: "https://www.acf.hhs.gov/ocs/low-income-home-energy-assistance-program-liheap", description: "Help paying heating and cooling bills.", type: "form" },
    { id: "3", title: "United Way 211", url: "https://www.211.org/", description: "Connect to local financial assistance programs.", type: "phone", phone: "211" },
  ],
  default: [
    { id: "1", title: "211.org - Local Help", url: "https://www.211.org/", description: "Free, confidential service connecting you to local resources.", type: "phone", phone: "211" },
    { id: "2", title: "Benefits.gov", url: "https://www.benefits.gov/", description: "Find government benefits you may qualify for.", type: "form" },
    { id: "3", title: "FindHelp.org", url: "https://www.findhelp.org/", description: "Search free and reduced-cost programs near you.", type: "website" },
  ]
}

interface SearchResult {
  id: string
  title: string
  url: string
  description: string
  type: "website" | "form" | "phone"
  phone?: string
}

function getDemoResponse(userMessage: string): string {
  const message = userMessage.toLowerCase()
  
  if (message.includes("housing") || message.includes("rent") || message.includes("eviction") || message.includes("landlord") || message.includes("apartment")) {
  return demoResponses.housing
  }
  if (message.includes("food") || message.includes("hungry") || message.includes("eat") || message.includes("meal") || message.includes("grocery")) {
  return demoResponses.food
  }
  if (message.includes("mental") || message.includes("therapy") || message.includes("counseling") || message.includes("depression") || message.includes("anxiety") || message.includes("stress") || message.includes("wellness")) {
  return demoResponses.mental
  }
  if (message.includes("youth") || message.includes("kids") || message.includes("children") || message.includes("teen") || message.includes("young people") || message.includes("after school") || message.includes("summer program") || message.includes("mentorship")) {
  return demoResponses.youth
  }
  if (message.includes("vote") || message.includes("voting") || message.includes("register") || message.includes("election") || message.includes("ballot")) {
  return demoResponses.voting
  }
  if (message.includes("bill") || message.includes("money") || message.includes("financial") || message.includes("pay") || message.includes("debt") || message.includes("assistance")) {
    return demoResponses.financial
  }
  
  return demoResponses.default
}

function getSearchResults(query: string): SearchResult[] {
  const q = query.toLowerCase()
  if (q.includes("food") || q.includes("pantry") || q.includes("hungry") || q.includes("snap")) {
    return demoSearchResults["food pantry"]
  }
  if (q.includes("housing") || q.includes("rent") || q.includes("eviction") || q.includes("apartment")) {
    return demoSearchResults["housing assistance"]
  }
  if (q.includes("vote") || q.includes("voting") || q.includes("election") || q.includes("register")) {
    return demoSearchResults["voting registration"]
  }
  if (q.includes("money") || q.includes("bill") || q.includes("financial") || q.includes("utility")) {
    return demoSearchResults["financial help"]
  }
  return demoSearchResults.default
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export function PathwayChat() {
  const [zipCode, setZipCode] = useState("")
  const [zipError, setZipError] = useState("")
  const [hasEnteredZip, setHasEnteredZip] = useState(false)
  const [showBubbles, setShowBubbles] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDemo, setIsDemo] = useState(false)
  const [isExpanding, setIsExpanding] = useState(false)
  
  // Research panel state
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedResource, setSelectedResource] = useState<SearchResult | null>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const zipInputRef = useRef<HTMLInputElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const hasStarted = messages.length > 0

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto"
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + "px"
    }
  }, [input])

  // Focus zip input on mount
  useEffect(() => {
    zipInputRef.current?.focus()
  }, [])

  // Focus search input when panel opens
  useEffect(() => {
    if (isPanelOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100)
    }
  }, [isPanelOpen])

  const validateZipCode = (zip: string) => {
    return /^\d{5}(-\d{4})?$/.test(zip)
  }

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateZipCode(zipCode)) {
      setZipError("Please enter a valid 5-digit zip code")
      return
    }
    setZipError("")
    setIsExpanding(true)
    
    setTimeout(() => {
      setHasEnteredZip(true)
      setTimeout(() => {
        setIsExpanding(false)
        setShowBubbles(true)
        inputRef.current?.focus()
      }, 100)
    }, 400)
  }

  const sendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    }
    
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch("/api/pathway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: text }],
          location: zipCode,
        }),
      })

      if (!response.ok) {
        setIsDemo(true)
        await simulateDemoResponse(text)
        return
      }

      const reader = response.body?.getReader()
      if (!reader) {
        setIsDemo(true)
        await simulateDemoResponse(text)
        return
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
      }
      setMessages(prev => [...prev, assistantMessage])

      const decoder = new TextDecoder()
      let content = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split("\n")

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const data = line.slice(5).trim()
            if (data === "[DONE]") continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.type === "text-delta" && parsed.delta) {
                content += parsed.delta
                setMessages(prev => 
                  prev.map(m => m.id === assistantMessage.id ? { ...m, content } : m)
                )
              }
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch {
      setIsDemo(true)
      await simulateDemoResponse(text)
    } finally {
      setIsLoading(false)
    }
  }

  const simulateDemoResponse = async (text: string) => {
    const response = getDemoResponse(text)
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
    }
    setMessages(prev => [...prev, assistantMessage])

    for (let i = 0; i <= response.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 6))
      setMessages(prev =>
        prev.map(m => m.id === assistantMessage.id ? { ...m, content: response.slice(0, i) } : m)
      )
    }
    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    setShowBubbles(false)
    sendMessage(input)
    setInput("")
  }

  const handleTopicClick = (prompt: string) => {
    if (prompt) {
      setShowBubbles(false)
      sendMessage(prompt)
    } else {
      inputRef.current?.focus()
    }
  }

  const handleStartOver = () => {
    setMessages([])
    setInput("")
    setIsDemo(false)
    setShowBubbles(true)
    setSearchResults([])
    setSelectedResource(null)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    setIsSearching(true)
    setSelectedResource(null)
    
    // Simulate search delay
    setTimeout(() => {
      setSearchResults(getSearchResults(searchQuery))
      setIsSearching(false)
    }, 600)
  }

  const handleAskAboutResource = (resource: SearchResult) => {
    setSelectedResource(resource)
    const question = `I found "${resource.title}" - can you tell me more about this resource and how to use it?`
    setInput(question)
    inputRef.current?.focus()
  }

  // Phase 1: Zip code entry
  if (!hasEnteredZip) {
    return (
      <div className="flex h-dvh flex-col bg-secondary/30">
        {/* Header */}
        <header className="relative z-50 flex-shrink-0 border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-4xl items-center px-4">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">AVENUE</span>
            </Link>
          </div>
        </header>

        {/* Centered zip code entry */}
        <div className="flex flex-1 flex-col items-center justify-center px-4">
          {/* Avatar */}
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary shadow-lg shadow-primary/25">
              <Sparkles className="h-10 w-10 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-accent shadow-md">
              <Bot className="h-4 w-4 text-foreground" />
            </div>
          </div>

          <h1 className="mt-6 text-center font-serif text-2xl tracking-tight text-foreground sm:text-3xl">
            Where are you located?
          </h1>
          
          <p className="mt-3 max-w-md text-center text-sm text-muted-foreground sm:text-base">
            Your zip code helps us find local resources and connect you with neighbors facing similar challenges.
          </p>

          {/* Zip code input */}
          <form onSubmit={handleZipSubmit} className="mt-8 w-full max-w-md">
            <div 
              className={`
                relative overflow-hidden rounded-3xl border-2 bg-card shadow-xl transition-all duration-500 ease-out
                ${isExpanding ? 'scale-105 border-primary shadow-primary/20' : 'border-border/60'}
                ${zipError ? 'border-destructive/60' : ''}
              `}
              style={{
                boxShadow: isExpanding 
                  ? '0 25px 50px -12px oklch(0.55 0.15 145 / 0.25), 0 12px 24px -8px oklch(0 0 0 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.1)'
                  : '0 10px 40px -10px oklch(0 0 0 / 0.15), 0 4px 12px -4px oklch(0 0 0 / 0.08), inset 0 1px 0 oklch(1 0 0 / 0.1)'
              }}
            >
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <input
                  ref={zipInputRef}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={5}
                  placeholder="Enter your zip code"
                  value={zipCode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 5)
                    setZipCode(value)
                    setZipError("")
                  }}
                  className="flex-1 bg-transparent text-lg font-medium outline-none placeholder:text-muted-foreground/50"
                />
                <Button 
                  type="submit" 
                  size="icon"
                  disabled={zipCode.length < 5}
                  className="h-10 w-10 flex-shrink-0 rounded-xl shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-40 disabled:shadow-none"
                >
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {zipError && (
              <p className="mt-3 text-center text-sm text-destructive">{zipError}</p>
            )}
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground/60">
            Your location is only used to find resources near you. We never share your data.
          </p>
        </div>
      </div>
    )
  }

  // Phase 2: Full chat interface with research panel
  return (
    <div className="flex h-dvh flex-col bg-secondary/30">
      {/* Header */}
      <header className="relative z-50 flex-shrink-0 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">AVENUE</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
              <MapPin className="h-3 w-3" />
              {zipCode}
            </span>
            {isDemo && (
              <span className="flex items-center gap-1.5 rounded-full bg-accent/60 px-3 py-1 text-xs font-medium text-foreground/70">
                <AlertCircle className="h-3 w-3" />
                Demo
              </span>
            )}
            {hasStarted && (
              <Button variant="ghost" size="sm" onClick={handleStartOver} className="hidden gap-2 text-muted-foreground sm:flex">
                <RefreshCw className="h-3.5 w-3.5" />
                New chat
              </Button>
            )}
            <Button
              variant={isPanelOpen ? "secondary" : "outline"}
              size="sm"
              onClick={() => setIsPanelOpen(!isPanelOpen)}
              className="gap-2"
            >
              {isPanelOpen ? (
                <>
                  <PanelRightClose className="h-4 w-4" />
                  <span className="hidden sm:inline">Close</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Research</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main content - split view */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat area */}
        <div className={`flex flex-1 flex-col transition-all duration-300 ${isPanelOpen ? 'lg:w-1/2' : 'w-full'}`}>
          {/* Messages area */}
          <div className="relative flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto max-w-3xl px-4">
                {!hasStarted ? (
                  // Welcome state
                  <div className="flex min-h-[calc(100dvh-3.5rem-6rem)] flex-col items-center justify-center py-8">
                    <div className="relative">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
                        <Sparkles className="h-8 w-8 text-primary-foreground" />
                      </div>
                    </div>
                    
                    <h2 className="mt-5 text-center font-serif text-xl tracking-tight text-foreground sm:text-2xl">
                      What are you facing today?
                    </h2>
                    
                    <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
                      Type below or tap a topic to get started
                    </p>
                  </div>
                ) : (
                  // Chat messages
                  <div className="flex flex-col gap-4 py-6 pb-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {message.role === "assistant" && (
                          <div className="mr-2 mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                        )}
                        <div
                          className={`relative max-w-[85%] sm:max-w-[75%] ${
                            message.role === "user"
                              ? "chat-bubble-user"
                              : "chat-bubble-assistant"
                          }`}
                        >
                          <div className="whitespace-pre-wrap text-sm leading-relaxed sm:text-base">
                            {message.content}
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {isLoading && messages[messages.length - 1]?.role === "user" && (
                      <div className="flex justify-start">
                        <div className="mr-2 mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Bot className="h-4 w-4 text-primary" />
                        </div>
                        <div className="chat-bubble-assistant">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:-0.3s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:-0.15s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60" />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>
            </div>

            {/* Floating suggestion bubbles */}
            {showBubbles && !hasStarted && (
              <div className="absolute inset-x-0 bottom-24 z-30 px-4 sm:bottom-20">
                <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3">
                  {suggestedTopics.map((topic) => (
                    <button
                      key={topic.label}
                      onClick={() => handleTopicClick(topic.prompt)}
                      className="suggestion-bubble"
                      style={{ animationDelay: `${topic.delay}ms` }}
                    >
                      <topic.icon className="h-4 w-4 text-primary" />
                      <span>{topic.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input area */}
            <div className="relative z-20 flex-shrink-0 border-t border-border/50 bg-background/80 backdrop-blur-xl">
              <form onSubmit={handleSubmit} className="mx-auto max-w-3xl p-4">
                <div className="chat-input-box flex items-end gap-2 rounded-2xl border border-border/60 px-4 py-3 shadow-lg">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSubmit(e)
                      }
                    }}
                    placeholder="Type your message..."
                    rows={1}
                    className="max-h-[120px] min-h-[24px] flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground/50 sm:text-base"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isLoading}
                    className="h-9 w-9 flex-shrink-0 rounded-xl shadow-md shadow-primary/20 disabled:opacity-40 disabled:shadow-none"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Research panel */}
        <div
          className={`
            fixed inset-y-14 right-0 z-40 w-full transform border-l border-border/50 bg-background/95 backdrop-blur-xl transition-transform duration-300 ease-out
            sm:w-96 lg:relative lg:inset-auto lg:z-auto lg:w-1/2 lg:max-w-md lg:transform-none
            ${isPanelOpen ? 'translate-x-0' : 'translate-x-full lg:hidden'}
          `}
        >
          <div className="flex h-full flex-col">
            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-border/50 p-4">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground">Research Resources</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsPanelOpen(false)}
                className="lg:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Search input */}
            <form onSubmit={handleSearch} className="border-b border-border/50 p-4">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for resources..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                />
                {searchQuery && (
                  <button type="button" onClick={() => { setSearchQuery(""); setSearchResults([]) }}>
                    <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["food pantry", "housing help", "voting", "financial aid"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => { setSearchQuery(term); handleSearch({ preventDefault: () => {} } as React.FormEvent) }}
                    className="rounded-full border border-border/60 bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </form>

            {/* Search results */}
            <div className="flex-1 overflow-y-auto p-4">
              {isSearching ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-3">
                  {searchResults.map((result) => (
                    <div
                      key={result.id}
                      className={`group rounded-xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md ${
                        selectedResource?.id === result.id ? 'border-primary ring-2 ring-primary/20' : 'border-border/60'
                      }`}
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {result.type === "form" && <FileText className="h-4 w-4 text-accent" />}
                          {result.type === "phone" && <Phone className="h-4 w-4 text-primary" />}
                          {result.type === "website" && <Globe className="h-4 w-4 text-muted-foreground" />}
                          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            {result.type}
                          </span>
                        </div>
                        <a
                          href={result.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                      <h4 className="font-semibold text-foreground">{result.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{result.description}</p>
                      {result.phone && (
                        <div className="mt-2 flex items-center gap-1 text-sm font-medium text-primary">
                          <Phone className="h-3 w-3" />
                          {result.phone}
                        </div>
                      )}
                      <div className="mt-3 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs"
                          onClick={() => handleAskAboutResource(result)}
                        >
                          Ask about this
                        </Button>
                        <Button
                          size="sm"
                          className="flex-1 text-xs"
                          asChild
                        >
                          <a href={result.url} target="_blank" rel="noopener noreferrer">
                            {result.type === "form" ? "Fill out" : "Visit"}
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-muted-foreground">No results found. Try different search terms.</p>
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Search className="mx-auto h-10 w-10 text-muted-foreground/40" />
                  <h4 className="mt-4 font-medium text-foreground">Search for resources</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Find forms, hotlines, and websites while you chat
                  </p>
                </div>
              )}
            </div>

            {/* Selected resource banner */}
            {selectedResource && (
              <div className="border-t border-border/50 bg-primary/5 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      {selectedResource.type === "form" && <FileText className="h-4 w-4 text-primary" />}
                      {selectedResource.type === "phone" && <Phone className="h-4 w-4 text-primary" />}
                      {selectedResource.type === "website" && <Globe className="h-4 w-4 text-primary" />}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Asking about:</p>
                      <p className="text-sm font-medium text-foreground">{selectedResource.title}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedResource(null)}
                    className="h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, lazy, Suspense } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  MapPin,
  Users,
  Home,
  Utensils,
  Heart,
  Briefcase,
  GraduationCap,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  Info,
  BarChart3,
  Map,
  List,
  Loader2,
  ExternalLink
} from "lucide-react"

// Dynamically import the map to avoid SSR issues
const SeattleMap = dynamic(() => import("@/components/seattle-map").then(mod => ({ default: mod.SeattleMap })), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-muted/20">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="text-sm text-muted-foreground">Loading Seattle map...</span>
      </div>
    </div>
  )
})

// Seattle zipcode data with needs
const seattleZipcodes = [
  {
    zipcode: "98101",
    name: "Downtown",
    totalUsers: 1247,
    needs: [
      { category: "housing", label: "Housing Help", count: 423, percentage: 34, icon: Home, color: "bg-terracotta-700" },
      { category: "mental", label: "Mental Health", count: 312, percentage: 25, icon: Heart, color: "bg-pink-500" },
      { category: "jobs", label: "Jobs & Training", count: 287, percentage: 23, icon: Briefcase, color: "bg-terracotta-500" },
      { category: "food", label: "Food Access", count: 225, percentage: 18, icon: Utensils, color: "bg-sage-900" },
    ],
    trend: "up",
    change: 12,
  },
  {
    zipcode: "98102",
    name: "Capitol Hill",
    totalUsers: 892,
    needs: [
      { category: "housing", label: "Housing Help", count: 356, percentage: 40, icon: Home, color: "bg-terracotta-700" },
      { category: "mental", label: "Mental Health", count: 223, percentage: 25, icon: Heart, color: "bg-pink-500" },
      { category: "youth", label: "Youth Programs", count: 178, percentage: 20, icon: GraduationCap, color: "bg-sage-700" },
      { category: "food", label: "Food Access", count: 135, percentage: 15, icon: Utensils, color: "bg-sage-900" },
    ],
    trend: "up",
    change: 8,
  },
  {
    zipcode: "98103",
    name: "Fremont/Wallingford",
    totalUsers: 634,
    needs: [
      { category: "youth", label: "Youth Programs", count: 228, percentage: 36, icon: GraduationCap, color: "bg-sage-700" },
      { category: "financial", label: "Financial Aid", count: 165, percentage: 26, icon: DollarSign, color: "bg-sand-900" },
      { category: "food", label: "Food Access", count: 139, percentage: 22, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 102, percentage: 16, icon: Home, color: "bg-terracotta-700" },
    ],
    trend: "down",
    change: 3,
  },
  {
    zipcode: "98104",
    name: "International District",
    totalUsers: 1523,
    needs: [
      { category: "food", label: "Food Access", count: 548, percentage: 36, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 472, percentage: 31, icon: Home, color: "bg-terracotta-700" },
      { category: "jobs", label: "Jobs & Training", count: 304, percentage: 20, icon: Briefcase, color: "bg-terracotta-500" },
      { category: "mental", label: "Mental Health", count: 199, percentage: 13, icon: Heart, color: "bg-pink-500" },
    ],
    trend: "up",
    change: 18,
  },
  {
    zipcode: "98105",
    name: "University District",
    totalUsers: 978,
    needs: [
      { category: "housing", label: "Housing Help", count: 401, percentage: 41, icon: Home, color: "bg-terracotta-700" },
      { category: "mental", label: "Mental Health", count: 264, percentage: 27, icon: Heart, color: "bg-pink-500" },
      { category: "food", label: "Food Access", count: 186, percentage: 19, icon: Utensils, color: "bg-sage-900" },
      { category: "jobs", label: "Jobs & Training", count: 127, percentage: 13, icon: Briefcase, color: "bg-terracotta-500" },
    ],
    trend: "up",
    change: 15,
  },
  {
    zipcode: "98106",
    name: "White Center/South Park",
    totalUsers: 1834,
    needs: [
      { category: "food", label: "Food Access", count: 623, percentage: 34, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 532, percentage: 29, icon: Home, color: "bg-terracotta-700" },
      { category: "youth", label: "Youth Programs", count: 385, percentage: 21, icon: GraduationCap, color: "bg-sage-700" },
      { category: "financial", label: "Financial Aid", count: 294, percentage: 16, icon: DollarSign, color: "bg-sand-900" },
    ],
    trend: "up",
    change: 22,
  },
  {
    zipcode: "98107",
    name: "Ballard",
    totalUsers: 521,
    needs: [
      { category: "housing", label: "Housing Help", count: 187, percentage: 36, icon: Home, color: "bg-terracotta-700" },
      { category: "mental", label: "Mental Health", count: 135, percentage: 26, icon: Heart, color: "bg-pink-500" },
      { category: "jobs", label: "Jobs & Training", count: 109, percentage: 21, icon: Briefcase, color: "bg-terracotta-500" },
      { category: "food", label: "Food Access", count: 90, percentage: 17, icon: Utensils, color: "bg-sage-900" },
    ],
    trend: "stable",
    change: 1,
  },
  {
    zipcode: "98108",
    name: "South Seattle/Georgetown",
    totalUsers: 1456,
    needs: [
      { category: "jobs", label: "Jobs & Training", count: 495, percentage: 34, icon: Briefcase, color: "bg-terracotta-500" },
      { category: "food", label: "Food Access", count: 407, percentage: 28, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 350, percentage: 24, icon: Home, color: "bg-terracotta-700" },
      { category: "youth", label: "Youth Programs", count: 204, percentage: 14, icon: GraduationCap, color: "bg-sage-700" },
    ],
    trend: "up",
    change: 14,
  },
  {
    zipcode: "98115",
    name: "Wedgwood/View Ridge",
    totalUsers: 398,
    needs: [
      { category: "youth", label: "Youth Programs", count: 147, percentage: 37, icon: GraduationCap, color: "bg-sage-700" },
      { category: "mental", label: "Mental Health", count: 103, percentage: 26, icon: Heart, color: "bg-pink-500" },
      { category: "food", label: "Food Access", count: 88, percentage: 22, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 60, percentage: 15, icon: Home, color: "bg-terracotta-700" },
    ],
    trend: "down",
    change: 5,
  },
  {
    zipcode: "98118",
    name: "Rainier Valley",
    totalUsers: 2156,
    needs: [
      { category: "food", label: "Food Access", count: 754, percentage: 35, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 625, percentage: 29, icon: Home, color: "bg-terracotta-700" },
      { category: "youth", label: "Youth Programs", count: 431, percentage: 20, icon: GraduationCap, color: "bg-sage-700" },
      { category: "jobs", label: "Jobs & Training", count: 346, percentage: 16, icon: Briefcase, color: "bg-terracotta-500" },
    ],
    trend: "up",
    change: 25,
  },
  {
    zipcode: "98122",
    name: "Central District",
    totalUsers: 1678,
    needs: [
      { category: "housing", label: "Housing Help", count: 587, percentage: 35, icon: Home, color: "bg-terracotta-700" },
      { category: "mental", label: "Mental Health", count: 419, percentage: 25, icon: Heart, color: "bg-pink-500" },
      { category: "food", label: "Food Access", count: 336, percentage: 20, icon: Utensils, color: "bg-sage-900" },
      { category: "youth", label: "Youth Programs", count: 336, percentage: 20, icon: GraduationCap, color: "bg-sage-700" },
    ],
    trend: "up",
    change: 19,
  },
  {
    zipcode: "98144",
    name: "Beacon Hill",
    totalUsers: 1342,
    needs: [
      { category: "food", label: "Food Access", count: 443, percentage: 33, icon: Utensils, color: "bg-sage-900" },
      { category: "housing", label: "Housing Help", count: 402, percentage: 30, icon: Home, color: "bg-terracotta-700" },
      { category: "youth", label: "Youth Programs", count: 295, percentage: 22, icon: GraduationCap, color: "bg-sage-700" },
      { category: "financial", label: "Financial Aid", count: 202, percentage: 15, icon: DollarSign, color: "bg-sand-900" },
    ],
    trend: "up",
    change: 11,
  },
]

// Get color intensity based on user count
function getIntensityColor(totalUsers: number) {
  if (totalUsers > 1800) return "bg-terracotta-600"
  if (totalUsers > 1400) return "bg-terracotta-700"
  if (totalUsers > 1000) return "bg-sage-900"
  if (totalUsers > 600) return "bg-sage-800"
  return "bg-sand-900"
}

function getIntensityTextColor(totalUsers: number) {
  if (totalUsers > 1800) return "text-terracotta-800"
  if (totalUsers > 1400) return "text-terracotta-700"
  if (totalUsers > 1000) return "text-sand-800"
  if (totalUsers > 600) return "text-sand-800"
  return "text-sage-800"
}

// City-wide stats
const cityStats = {
  totalUsers: seattleZipcodes.reduce((acc, z) => acc + z.totalUsers, 0),
  topNeed: "Housing Help",
  topNeedPercentage: 32,
  growthRate: 15,
  activeZipcodes: seattleZipcodes.length,
}

export function CityReports() {
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const [selectedZipcode, setSelectedZipcode] = useState<string | null>(null)
  const [hoveredZipcode, setHoveredZipcode] = useState<string | null>(null)

  const selectedData = seattleZipcodes.find(z => z.zipcode === selectedZipcode)

  // Sort zipcodes by total users for list view
  const sortedZipcodes = [...seattleZipcodes].sort((a, b) => b.totalUsers - a.totalUsers)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Page header */}
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="mb-4 gap-2 text-muted-foreground" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </Button>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Seattle Needs Map</h1>
              <p className="mt-1 text-muted-foreground">
                Community needs by neighborhood - data from {cityStats.totalUsers.toLocaleString()} community members
              </p>
            </div>
            
            {/* View toggle */}
            <div className="flex gap-1 rounded-lg border border-border bg-muted/50 p-1">
              <button
                onClick={() => setViewMode("map")}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  viewMode === "map"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Map className="h-4 w-4" />
                Map View
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  viewMode === "list"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <List className="h-4 w-4" />
                List View
              </button>
            </div>
          </div>
        </div>

        {/* City-wide stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold text-foreground">{cityStats.totalUsers.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta-100">
                <Home className="h-6 w-6 text-terracotta-700" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Top Need</p>
                <p className="text-2xl font-bold text-foreground">{cityStats.topNeed}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100">
                <TrendingUp className="h-6 w-6 text-sage-800" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Growth</p>
                <p className="text-2xl font-bold text-foreground">+{cityStats.growthRate}%</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta-200">
                <MapPin className="h-6 w-6 text-terracotta-800" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Zipcodes</p>
                <p className="text-2xl font-bold text-foreground">{cityStats.activeZipcodes}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Legend */}
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Info className="h-4 w-4 text-muted-foreground" />
            <span>Need Intensity:</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-sand-900 shadow-sm" />
              <span className="text-sm text-muted-foreground">Low (&lt;600)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-sage-800 shadow-sm" />
              <span className="text-sm text-muted-foreground">Moderate (600-1k)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-sage-900 shadow-sm" />
              <span className="text-sm text-muted-foreground">High (1k-1.4k)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-terracotta-700 shadow-sm" />
              <span className="text-sm text-muted-foreground">Very High (1.4k-1.8k)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-terracotta-600 shadow-sm" />
              <span className="text-sm text-muted-foreground">Critical (&gt;1.8k)</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map or List View */}
          <div className="lg:col-span-2">
            {viewMode === "map" ? (
              <Card className="overflow-hidden shadow-lg">
                <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-transparent py-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Map className="h-5 w-5 text-primary" />
                    Seattle Neighborhoods
                    <Badge variant="secondary" className="ml-2">Interactive</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {/* Real Seattle Map */}
                  <div className="h-[500px] w-full sm:h-[600px]">
                    <SeattleMap
                      zipcodes={seattleZipcodes}
                      selectedZipcode={selectedZipcode}
                      onSelectZipcode={setSelectedZipcode}
                      onHoverZipcode={setHoveredZipcode}
                    />
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-lg">
                <CardHeader className="border-b border-border py-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    All Neighborhoods
                    <Badge variant="secondary" className="ml-2">Ranked by need</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {sortedZipcodes.map((zone, index) => (
                      <button
                        key={zone.zipcode}
                        onClick={() => setSelectedZipcode(selectedZipcode === zone.zipcode ? null : zone.zipcode)}
                        className={`flex w-full items-center gap-4 p-4 text-left transition-all hover:bg-muted/50 ${
                          selectedZipcode === zone.zipcode ? "bg-primary/5 ring-1 ring-inset ring-primary/20" : ""
                        }`}
                      >
                        {/* Rank */}
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          index < 3 ? "bg-terracotta-600 text-terracotta-800 dark:bg-terracotta-600 dark:text-terracotta-800" : "bg-muted text-muted-foreground"
                        }`}>
                          {index + 1}
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{zone.name}</span>
                            <Badge variant="outline" className="text-xs">{zone.zipcode}</Badge>
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-sm">
                            <span className={`font-semibold ${getIntensityTextColor(zone.totalUsers)}`}>
                              {zone.totalUsers.toLocaleString()} users
                            </span>
                            <span className="text-muted-foreground">
                              Top: {zone.needs[0]?.label}
                            </span>
                          </div>
                        </div>
                        
                        {/* Trend */}
                        <div className="flex items-center gap-1 text-sm">
                          {zone.trend === "up" ? (
                            <span className="flex items-center gap-1 text-sage-800">
                              <TrendingUp className="h-4 w-4" />
                              +{zone.change}%
                            </span>
                          ) : zone.trend === "down" ? (
                            <span className="flex items-center gap-1 text-terracotta-800">
                              <TrendingDown className="h-4 w-4" />
                              -{zone.change}%
                            </span>
                          ) : (
                            <span className="text-muted-foreground">Stable</span>
                          )}
                        </div>
                        
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-1">
            <Card className={`sticky top-4 transition-all shadow-lg ${selectedData ? "ring-2 ring-primary/20" : ""}`}>
              <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-transparent py-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  {selectedData ? selectedData.name : "Neighborhood Details"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                {selectedData ? (
                  <div className="space-y-6">
                    {/* Header stats */}
                    <div className="flex items-center justify-between rounded-xl bg-muted/50 p-4">
                      <div>
                        <p className="text-sm text-muted-foreground">ZIP Code</p>
                        <p className="text-xl font-bold text-foreground">{selectedData.zipcode}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total Users</p>
                        <p className={`text-xl font-bold ${getIntensityTextColor(selectedData.totalUsers)}`}>
                          {selectedData.totalUsers.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Trend */}
                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm text-muted-foreground">Monthly Trend</span>
                      {selectedData.trend === "up" ? (
                        <Badge className="gap-1 bg-sage-100 text-sage-800 hover:bg-sage-100">
                          <TrendingUp className="h-3 w-3" />
                          +{selectedData.change}% growth
                        </Badge>
                      ) : selectedData.trend === "down" ? (
                        <Badge className="gap-1 bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-100">
                          <TrendingDown className="h-3 w-3" />
                          -{selectedData.change}% decrease
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Stable</Badge>
                      )}
                    </div>

                    {/* Needs breakdown */}
                    <div>
                      <h4 className="mb-3 font-semibold text-foreground">Needs Breakdown</h4>
                      <div className="space-y-3">
                        {selectedData.needs.map((need) => (
                          <div key={need.category}>
                            <div className="mb-1 flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <need.icon className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-foreground">{need.label}</span>
                              </div>
                              <span className="text-muted-foreground">
                                {need.count.toLocaleString()} ({need.percentage}%)
                              </span>
                            </div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                              <div
                                className={`h-full rounded-full ${need.color} transition-all duration-500`}
                                style={{ width: `${need.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2 pt-2">
                      <Button className="w-full gap-2" asChild>
                        <Link href={`/resources?zip=${selectedData.zipcode}`}>
                          <ExternalLink className="h-4 w-4" />
                          View Resources in {selectedData.zipcode}
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full gap-2" asChild>
                        <Link href={`/pathway?zip=${selectedData.zipcode}`}>
                          <MapPin className="h-4 w-4" />
                          Get Help in This Area
                        </Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <MapPin className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Select a Neighborhood</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Click on a neighborhood on the map or list to see detailed needs data
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Data source note */}
        <div className="mt-8 rounded-xl border border-border bg-muted/30 p-4 text-center text-sm text-muted-foreground">
          <p>
            Data reflects anonymized, aggregated community member requests through AVENUE.
            Updated monthly. <Link href="/about" className="text-primary hover:underline">Learn more about our methodology</Link>.
          </p>
        </div>
      </main>
    </div>
  )
}

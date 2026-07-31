import { Metadata } from "next"
import { CommunityHub } from "@/components/community-hub"

export const metadata: Metadata = {
  title: "Community — AVENUE",
  description: "See what your neighbors are concerned about and find strength in shared voices.",
}

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-background">
      <CommunityHub />
    </main>
  )
}

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { ThreeLayers } from "@/components/three-layers"
import { PathwayPreview } from "@/components/pathway-preview"
import { CommunitySection } from "@/components/community-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <ThreeLayers />
      <PathwayPreview />
      <CommunitySection />
      <Footer />
    </main>
  )
}

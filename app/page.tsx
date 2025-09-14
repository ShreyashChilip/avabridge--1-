import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TokenomicsSection } from "@/components/tokenomics-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { TeamSection } from "@/components/team-section"
import { PartnershipsSection } from "@/components/partnerships-section"
import { StatsSection } from "@/components/stats-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <TokenomicsSection />
        <RoadmapSection />
        <TeamSection />
        <PartnershipsSection />
      </main>
      <Footer />
    </div>
  )
}

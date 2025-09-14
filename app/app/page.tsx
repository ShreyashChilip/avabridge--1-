import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { BridgeInterface } from "@/components/bridge-interface"
import { YieldOpportunities } from "@/components/yield-opportunities"
import { PortfolioOverview } from "@/components/portfolio-overview"
import { RecentTransactions } from "@/components/recent-transactions"

export default function AppPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <DashboardStats />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <BridgeInterface />
              <YieldOpportunities />
            </div>
            <div className="space-y-8">
              <PortfolioOverview />
              <RecentTransactions />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

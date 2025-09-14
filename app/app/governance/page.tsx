import { DashboardHeader } from "@/components/dashboard-header"
import { GovernanceOverview } from "@/components/governance-overview"
import { ProposalList } from "@/components/proposal-list"
import { VotingPower } from "@/components/voting-power"
import { GovernanceStats } from "@/components/governance-stats"

export default function GovernancePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Governance</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Participate in AvaBridge protocol governance by creating proposals, voting on decisions, and shaping the
              future of cross-chain infrastructure.
            </p>
          </div>

          <GovernanceStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <GovernanceOverview />
              <ProposalList />
            </div>
            <div>
              <VotingPower />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

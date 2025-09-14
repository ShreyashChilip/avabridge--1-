import { DashboardHeader } from "@/components/dashboard-header"
import { StakingInterface } from "@/components/staking-interface"
import { StakingStats } from "@/components/staking-stats"
import { ValidatorList } from "@/components/validator-list"
import { StakingRewards } from "@/components/staking-rewards"

export default function StakingPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Liquid Staking</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stake your AVAX while maintaining liquidity. Earn staking rewards and receive liquid staking tokens that
              can be used across DeFi.
            </p>
          </div>

          <StakingStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <StakingInterface />
              <ValidatorList />
            </div>
            <div>
              <StakingRewards />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

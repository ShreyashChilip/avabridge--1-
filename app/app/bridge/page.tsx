import { DashboardHeader } from "@/components/dashboard-header"
import { CrossChainBridge } from "@/components/cross-chain-bridge"
import { BridgeStats } from "@/components/bridge-stats"
import { SupportedChains } from "@/components/supported-chains"
import { BridgeTransactions } from "@/components/bridge-transactions"

export default function BridgePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Cross-Chain Bridge</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bridge assets seamlessly between Avalanche subnets and other blockchains with minimal fees and fast
              confirmation times.
            </p>
          </div>

          <BridgeStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <CrossChainBridge />
              <SupportedChains />
            </div>
            <div>
              <BridgeTransactions />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

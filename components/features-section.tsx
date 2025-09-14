import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeftRight, Coins, Vote, BarChart3, Shield, Zap, Users, Globe, Lock } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: ArrowLeftRight,
      title: "Cross-Chain Bridging",
      description:
        "Seamlessly bridge assets between Avalanche subnets and C-Chain with minimal fees and fast confirmation times.",
      badge: "Core Feature",
    },
    {
      icon: Coins,
      title: "Liquid Staking",
      description:
        "Stake your bridged assets while maintaining liquidity. Earn staking rewards without locking up your capital.",
      badge: "High Yield",
    },
    {
      icon: Vote,
      title: "Governance Participation",
      description:
        "Vote on protocol upgrades, fee structures, and new subnet integrations. Shape the future of AvaBridge.",
      badge: "Community",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Track your portfolio performance, yield farming returns, and cross-chain transaction history in real-time.",
      badge: "Pro Tools",
    },
    {
      icon: Shield,
      title: "Multi-Sig Security",
      description:
        "Enterprise-grade security with multi-signature wallets and time-locked upgrades for maximum protection.",
      badge: "Security",
    },
    {
      icon: Zap,
      title: "Flash Loans",
      description: "Access instant liquidity for arbitrage opportunities across different subnets without collateral.",
      badge: "Advanced",
    },
    {
      icon: Users,
      title: "Community Pools",
      description: "Join community-managed liquidity pools and earn fees from cross-chain transactions.",
      badge: "Social",
    },
    {
      icon: Globe,
      title: "Multi-Subnet Support",
      description:
        "Connect to multiple Avalanche subnets including DeFi Kingdoms, Swimmer Network, and custom subnets.",
      badge: "Ecosystem",
    },
    {
      icon: Lock,
      title: "Yield Vaults",
      description: "Automated yield optimization strategies that maximize returns across different DeFi protocols.",
      badge: "Auto-Compound",
    },
  ]

  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Comprehensive DeFi Infrastructure
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Everything you need to maximize your subnet assets' potential in the Avalanche ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="relative overflow-hidden border-border bg-card hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-card-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

export function TokenomicsSection() {
  const tokenDistribution = [
    { name: "Community Rewards", value: 40, color: "hsl(var(--chart-1))" },
    { name: "Team & Advisors", value: 20, color: "hsl(var(--chart-2))" },
    { name: "Treasury", value: 15, color: "hsl(var(--chart-3))" },
    { name: "Liquidity Mining", value: 15, color: "hsl(var(--chart-4))" },
    { name: "Public Sale", value: 10, color: "hsl(var(--chart-5))" },
  ]

  const vestingSchedule = [
    { month: "Month 1", team: 0, community: 10, treasury: 5 },
    { month: "Month 6", team: 5, community: 25, treasury: 10 },
    { month: "Month 12", team: 10, community: 40, treasury: 15 },
    { month: "Month 24", team: 15, community: 70, treasury: 25 },
    { month: "Month 36", team: 20, community: 100, treasury: 40 },
  ]

  const tokenMetrics = [
    { label: "Total Supply", value: "1,000,000,000 AVA", description: "Fixed supply with no inflation" },
    { label: "Initial Circulating", value: "100,000,000 AVA", description: "10% of total supply at launch" },
    { label: "Market Cap (Est.)", value: "$50,000,000", description: "Based on $0.50 initial price" },
    { label: "Staking APY", value: "12-18%", description: "Variable based on network participation" },
  ]

  return (
    <section id="tokenomics" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            AVA Token Economics
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Designed for sustainable growth and community governance with aligned incentives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Token Distribution Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Token Distribution</CardTitle>
              <CardDescription>Fair distribution focused on community and ecosystem growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tokenDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {tokenDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, "Allocation"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {tokenDistribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vesting Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Vesting Schedule</CardTitle>
              <CardDescription>Gradual token release to ensure long-term alignment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={vestingSchedule}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="community" stackId="a" fill="hsl(var(--chart-1))" />
                    <Bar dataKey="team" stackId="a" fill="hsl(var(--chart-2))" />
                    <Bar dataKey="treasury" stackId="a" fill="hsl(var(--chart-3))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Token Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tokenMetrics.map((metric, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs uppercase tracking-wide">{metric.label}</CardDescription>
                <CardTitle className="text-2xl font-bold text-primary">{metric.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Token Utility */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Token Utility</CardTitle>
            <CardDescription>Multiple use cases driving token demand and ecosystem growth</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Governance</h4>
                <p className="text-sm text-muted-foreground">
                  Vote on protocol upgrades, fee structures, and treasury allocation decisions.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Staking Rewards</h4>
                <p className="text-sm text-muted-foreground">
                  Earn yield by staking AVA tokens and securing the network infrastructure.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Fee Discounts</h4>
                <p className="text-sm text-muted-foreground">
                  Reduce bridging and transaction fees by holding and using AVA tokens.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Liquidity Mining</h4>
                <p className="text-sm text-muted-foreground">
                  Provide liquidity to earn additional AVA rewards and trading fees.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Premium Features</h4>
                <p className="text-sm text-muted-foreground">
                  Access advanced analytics, priority support, and exclusive features.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-card-foreground">Buyback & Burn</h4>
                <p className="text-sm text-muted-foreground">
                  Protocol revenue used to buy back and burn tokens, reducing supply.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

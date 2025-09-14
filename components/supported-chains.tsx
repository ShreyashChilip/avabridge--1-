"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ExternalLink, CheckCircle, Clock } from "lucide-react"

export function SupportedChains() {
  const chains = [
    {
      name: "Avalanche C-Chain",
      symbol: "AVAX",
      logo: "/avalanche-logo-abstract.png",
      status: "active",
      volume24h: "$1.2M",
      transactions: "8,234",
      avgTime: "2 min",
      uptime: 99.9,
      description: "Primary Avalanche network with full EVM compatibility",
    },
    {
      name: "Gaming Subnet",
      symbol: "GAME",
      logo: "/placeholder.svg?height=40&width=40&text=GAME",
      status: "active",
      volume24h: "$456K",
      transactions: "2,847",
      avgTime: "1 min",
      uptime: 99.8,
      description: "High-performance subnet optimized for gaming applications",
    },
    {
      name: "DeFi Subnet",
      symbol: "DEFI",
      logo: "/placeholder.svg?height=40&width=40&text=DEFI",
      status: "active",
      volume24h: "$789K",
      transactions: "1,923",
      avgTime: "3 min",
      uptime: 99.7,
      description: "Specialized subnet for decentralized finance protocols",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      logo: "/placeholder.svg?height=40&width=40&text=ETH",
      status: "active",
      volume24h: "$234K",
      transactions: "456",
      avgTime: "15 min",
      uptime: 99.5,
      description: "Ethereum mainnet integration via secure bridge",
    },
    {
      name: "Polygon",
      symbol: "MATIC",
      logo: "/placeholder.svg?height=40&width=40&text=MATIC",
      status: "coming-soon",
      volume24h: "-",
      transactions: "-",
      avgTime: "5 min",
      uptime: 0,
      description: "Polygon integration coming Q2 2024",
    },
    {
      name: "Arbitrum",
      symbol: "ARB",
      logo: "/placeholder.svg?height=40&width=40&text=ARB",
      status: "coming-soon",
      volume24h: "-",
      transactions: "-",
      avgTime: "8 min",
      uptime: 0,
      description: "Arbitrum One integration in development",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "coming-soon":
        return <Clock className="h-4 w-4 text-secondary" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-primary text-primary-foreground">Active</Badge>
      case "coming-soon":
        return <Badge variant="secondary">Coming Soon</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>Supported Chains</span>
        </CardTitle>
        <CardDescription>Networks available for cross-chain bridging</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {chains.map((chain, index) => (
          <div key={index} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={chain.logo || "/placeholder.svg"} alt={chain.name} className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-semibold text-card-foreground flex items-center space-x-2">
                    <span>{chain.name}</span>
                    {getStatusIcon(chain.status)}
                  </h3>
                  <p className="text-sm text-muted-foreground">{chain.description}</p>
                </div>
              </div>
              {getStatusBadge(chain.status)}
            </div>

            {chain.status === "active" && (
              <>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">24h Volume</p>
                    <p className="font-semibold">{chain.volume24h}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Transactions</p>
                    <p className="font-semibold">{chain.transactions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Avg Time</p>
                    <p className="font-semibold">{chain.avgTime}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Uptime</span>
                    <span>{chain.uptime}%</span>
                  </div>
                  <Progress value={chain.uptime} className="h-2" />
                </div>
              </>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-muted-foreground">
                {chain.status === "active" ? "Bridge available" : "Integration in progress"}
              </div>
              {chain.status === "active" && (
                <button className="flex items-center space-x-1 text-xs text-primary hover:text-primary/80 transition-colors">
                  <span>View Explorer</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

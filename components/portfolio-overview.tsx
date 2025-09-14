"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAccount } from "wagmi"
import { TrendingUp, Shield, Zap } from "lucide-react"

export function PortfolioOverview() {
  const { isConnected } = useAccount()

  const positions = [
    {
      protocol: "Aave V3",
      amount: "5.2847 AVAX",
      value: "$184.32",
      apy: "6.2%",
      yield: "$11.43",
      icon: Shield,
      color: "bg-primary",
    },
    {
      protocol: "Benqi",
      amount: "3.1592 AVAX",
      value: "$110.57",
      apy: "8.7%",
      yield: "$9.62",
      icon: TrendingUp,
      color: "bg-secondary",
    },
    {
      protocol: "Trader Joe",
      amount: "2.0000 AVAX",
      value: "$70.00",
      apy: "12.5%",
      yield: "$8.75",
      icon: Zap,
      color: "bg-accent",
    },
  ]

  const totalValue = positions.reduce((sum, pos) => sum + Number.parseFloat(pos.value.replace("$", "")), 0)

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Overview</CardTitle>
          <CardDescription>Connect your wallet to view your positions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>Connect your wallet to see your DeFi positions</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>Your active DeFi positions across protocols</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {positions.map((position, index) => {
          const IconComponent = position.icon
          const percentage = (Number.parseFloat(position.value.replace("$", "")) / totalValue) * 100

          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${position.color}`}>
                    <IconComponent className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{position.protocol}</p>
                    <p className="text-xs text-muted-foreground">{position.amount}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{position.value}</p>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      {position.apy}
                    </Badge>
                    <span className="text-xs text-primary">+{position.yield}</span>
                  </div>
                </div>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          )
        })}

        <div className="pt-4 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="font-medium">Total Portfolio</span>
            <span className="font-bold text-lg">${totalValue.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

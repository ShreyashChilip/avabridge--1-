"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, ArrowUpDown, Clock, DollarSign } from "lucide-react"

export function BridgeStats() {
  const stats = [
    {
      title: "Total Volume (24h)",
      value: "$2.4M",
      change: "+18.2%",
      icon: DollarSign,
      description: "Cross-chain bridge volume in last 24 hours",
    },
    {
      title: "Total Transactions",
      value: "12,847",
      change: "+156",
      icon: ArrowUpDown,
      description: "Successful bridge transactions across all chains",
    },
    {
      title: "Average Bridge Time",
      value: "4.2 min",
      change: "-0.8 min",
      icon: Clock,
      description: "Average time for cross-chain transactions",
    },
    {
      title: "Success Rate",
      value: "99.8%",
      change: "+0.1%",
      icon: TrendingUp,
      description: "Bridge transaction success rate",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="flex items-center space-x-1 text-xs">
              <span className="text-primary">{stat.change}</span>
              <span className="text-muted-foreground">from yesterday</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

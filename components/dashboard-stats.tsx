"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Users, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { useAccount } from "wagmi"

export function DashboardStats() {
  const { isConnected } = useAccount()
  const [stats, setStats] = useState({
    totalValue: "$0.00",
    totalYield: "$0.00",
    activePositions: "0",
    totalTransactions: "0",
    valueChange: "+0.00%",
    yieldChange: "+0.00%",
    positionsChange: "+0",
    transactionsChange: "+0",
  })

  useEffect(() => {
    if (isConnected) {
      // Simulate loading user-specific stats
      setStats({
        totalValue: "$12,847.32",
        totalYield: "$1,234.56",
        activePositions: "3",
        totalTransactions: "47",
        valueChange: "+12.5%",
        yieldChange: "+8.2%",
        positionsChange: "+1",
        transactionsChange: "+5",
      })
    } else {
      setStats({
        totalValue: "$0.00",
        totalYield: "$0.00",
        activePositions: "0",
        totalTransactions: "0",
        valueChange: "+0.00%",
        yieldChange: "+0.00%",
        positionsChange: "+0",
        transactionsChange: "+0",
      })
    }
  }, [isConnected])

  const statCards = [
    {
      title: "Total Portfolio Value",
      value: stats.totalValue,
      change: stats.valueChange,
      icon: DollarSign,
      positive: stats.valueChange.startsWith("+"),
    },
    {
      title: "Total Yield Earned",
      value: stats.totalYield,
      change: stats.yieldChange,
      icon: TrendingUp,
      positive: stats.yieldChange.startsWith("+"),
    },
    {
      title: "Active Positions",
      value: stats.activePositions,
      change: stats.positionsChange,
      icon: Users,
      positive: stats.positionsChange.startsWith("+"),
    },
    {
      title: "Total Transactions",
      value: stats.totalTransactions,
      change: stats.transactionsChange,
      icon: Zap,
      positive: stats.transactionsChange.startsWith("+"),
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="flex items-center space-x-1 text-xs">
              {stat.positive ? (
                <ArrowUpRight className="h-3 w-3 text-primary" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-destructive" />
              )}
              <span className={stat.positive ? "text-primary" : "text-destructive"}>{stat.change}</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

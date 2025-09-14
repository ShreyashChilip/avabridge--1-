"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, DollarSign, Clock } from "lucide-react"

export function StakingStats() {
  const stats = [
    {
      title: "Total Staked",
      value: "$45.2M",
      change: "+12.5%",
      icon: DollarSign,
      description: "Total AVAX staked across all validators",
    },
    {
      title: "Current APY",
      value: "15.2%",
      change: "+0.3%",
      icon: TrendingUp,
      description: "Average staking rewards across validators",
    },
    {
      title: "Active Stakers",
      value: "2,847",
      change: "+156",
      icon: Users,
      description: "Number of active staking participants",
    },
    {
      title: "Avg Unstaking Time",
      value: "14 days",
      change: "No change",
      icon: Clock,
      description: "Average time to unstake and receive AVAX",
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
              <span className="text-muted-foreground">from last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

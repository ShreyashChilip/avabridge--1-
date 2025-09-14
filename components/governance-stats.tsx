"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Vote, Users, TrendingUp, Clock } from "lucide-react"

export function GovernanceStats() {
  const stats = [
    {
      title: "Active Proposals",
      value: "3",
      change: "+1",
      icon: Vote,
      description: "Proposals currently open for voting",
    },
    {
      title: "Total Participants",
      value: "2,847",
      change: "+156",
      icon: Users,
      description: "Unique addresses that have voted",
    },
    {
      title: "Voting Power",
      value: "12.4M AVAX",
      change: "+2.1M",
      icon: TrendingUp,
      description: "Total voting power in circulation",
    },
    {
      title: "Avg Voting Time",
      value: "5.2 days",
      change: "-0.3 days",
      icon: Clock,
      description: "Average proposal voting period",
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

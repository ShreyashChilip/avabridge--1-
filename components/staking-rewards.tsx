"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAccount } from "wagmi"
import { TrendingUp, Calendar, Coins } from "lucide-react"

export function StakingRewards() {
  const { isConnected } = useAccount()

  const rewardHistory = [
    {
      date: "2024-01-15",
      amount: "0.2847 AVAX",
      value: "$9.96",
      validator: "Avalanche Foundation",
    },
    {
      date: "2024-01-08",
      amount: "0.2654 AVAX",
      value: "$9.29",
      validator: "Trader Joe",
    },
    {
      date: "2024-01-01",
      amount: "0.2891 AVAX",
      value: "$10.12",
      validator: "Avalanche Foundation",
    },
    {
      date: "2023-12-25",
      amount: "0.2743 AVAX",
      value: "$9.60",
      validator: "Benqi",
    },
  ]

  const upcomingRewards = [
    {
      validator: "Avalanche Foundation",
      estimatedReward: "0.2950 AVAX",
      daysRemaining: 2,
    },
    {
      validator: "Trader Joe",
      estimatedReward: "0.1847 AVAX",
      daysRemaining: 4,
    },
  ]

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Staking Rewards</CardTitle>
          <CardDescription>Connect wallet to view rewards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Coins className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Connect your wallet to track staking rewards</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5" />
          <span>Staking Rewards</span>
        </CardTitle>
        <CardDescription>Track your staking rewards and upcoming distributions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Rewards Summary */}
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <h3 className="text-sm font-medium mb-3">Current Period</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pending Rewards:</span>
              <span className="text-primary font-medium">1.2847 AVAX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">USD Value:</span>
              <span>$44.96</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Next Distribution:</span>
              <span>2 days</span>
            </div>
          </div>
        </div>

        {/* Upcoming Rewards */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Upcoming Rewards</h3>
          {upcomingRewards.map((reward, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div>
                <p className="font-medium text-sm">{reward.validator}</p>
                <p className="text-xs text-muted-foreground">Est. {reward.estimatedReward}</p>
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="text-xs">
                  {reward.daysRemaining}d
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Reward Distribution Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Distribution Progress</span>
            <span>5/7 days</span>
          </div>
          <Progress value={71} className="h-2" />
          <p className="text-xs text-muted-foreground">Rewards distributed every 7 days</p>
        </div>

        {/* Recent Rewards History */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Recent Rewards</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {rewardHistory.map((reward, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded border border-border">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{reward.amount}</p>
                    <p className="text-xs text-muted-foreground">{reward.validator}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{reward.value}</p>
                  <p className="text-xs text-muted-foreground">{reward.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Earned */}
        <div className="pt-4 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="font-medium">Total Earned (All Time)</span>
            <div className="text-right">
              <p className="font-bold text-lg text-primary">2.8472 AVAX</p>
              <p className="text-sm text-muted-foreground">$99.65</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAccount } from "wagmi"
import { ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react"

export function RecentTransactions() {
  const { isConnected } = useAccount()

  const transactions = [
    {
      type: "deposit",
      protocol: "Aave V3",
      amount: "2.5000 AVAX",
      value: "$87.50",
      status: "completed",
      timestamp: "2 hours ago",
      hash: "0x1234...5678",
    },
    {
      type: "withdraw",
      protocol: "Benqi",
      amount: "1.2500 AVAX",
      value: "$43.75",
      status: "completed",
      timestamp: "1 day ago",
      hash: "0x2345...6789",
    },
    {
      type: "deposit",
      protocol: "Trader Joe",
      amount: "3.0000 AVAX",
      value: "$105.00",
      status: "pending",
      timestamp: "2 days ago",
      hash: "0x3456...7890",
    },
    {
      type: "withdraw",
      protocol: "Aave V3",
      amount: "0.7500 AVAX",
      value: "$26.25",
      status: "completed",
      timestamp: "3 days ago",
      hash: "0x4567...8901",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-primary text-primary-foreground"
      case "pending":
        return "bg-secondary text-secondary-foreground"
      case "failed":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    return type === "deposit" ? ArrowUpRight : ArrowDownLeft
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest bridge and DeFi transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>Connect your wallet to view transaction history</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Your latest bridge and DeFi transactions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.map((tx, index) => {
          const TypeIcon = getTypeIcon(tx.type)

          return (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${tx.type === "deposit" ? "bg-primary" : "bg-secondary"}`}>
                  <TypeIcon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-sm capitalize">{tx.type}</p>
                    <Badge variant="outline" className="text-xs">
                      {tx.protocol}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {tx.amount} • {tx.value}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <Badge className={`${getStatusColor(tx.status)} text-xs mb-1`}>{tx.status}</Badge>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{tx.timestamp}</span>
                </div>
              </div>
            </div>
          )
        })}

        <div className="pt-2 text-center">
          <a href="/app/transactions" className="text-sm text-primary hover:text-primary/80 transition-colors">
            View all transactions →
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

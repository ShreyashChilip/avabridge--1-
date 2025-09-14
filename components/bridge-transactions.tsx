"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAccount } from "wagmi"
import { ArrowRight, ExternalLink, Clock, CheckCircle, AlertCircle } from "lucide-react"

export function BridgeTransactions() {
  const { isConnected } = useAccount()

  const transactions = [
    {
      id: "0x1234...5678",
      fromChain: "Avalanche C-Chain",
      toChain: "Gaming Subnet",
      token: "AVAX",
      amount: "5.2500",
      status: "completed",
      timestamp: "2 hours ago",
      fee: "0.003 AVAX",
    },
    {
      id: "0x2345...6789",
      fromChain: "Gaming Subnet",
      toChain: "Avalanche C-Chain",
      token: "GAME",
      amount: "1,250.00",
      status: "pending",
      timestamp: "5 hours ago",
      fee: "0.001 GAME",
    },
    {
      id: "0x3456...7890",
      fromChain: "Ethereum",
      toChain: "Avalanche C-Chain",
      token: "USDC",
      amount: "1,000.00",
      status: "completed",
      timestamp: "1 day ago",
      fee: "0.015 ETH",
    },
    {
      id: "0x4567...8901",
      fromChain: "DeFi Subnet",
      toChain: "Avalanche C-Chain",
      token: "DEFI",
      amount: "750.00",
      status: "failed",
      timestamp: "2 days ago",
      fee: "0.002 DEFI",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "pending":
        return <Clock className="h-4 w-4 text-secondary" />
      case "failed":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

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

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Bridge Transactions</CardTitle>
          <CardDescription>Your cross-chain transaction history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <ArrowRight className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Connect your wallet to view bridge transactions</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bridge Transactions</CardTitle>
        <CardDescription>Your recent cross-chain transfers</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.map((tx, index) => (
          <div key={index} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getStatusIcon(tx.status)}
                <span className="font-medium text-sm">
                  {tx.amount} {tx.token}
                </span>
              </div>
              <Badge className={`${getStatusColor(tx.status)} text-xs`}>{tx.status}</Badge>
            </div>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{tx.fromChain}</span>
              <ArrowRight className="h-3 w-3" />
              <span>{tx.toChain}</span>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Fee: {tx.fee}</span>
              <span>{tx.timestamp}</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs font-mono text-muted-foreground">{tx.id}</span>
              <button className="flex items-center space-x-1 text-xs text-primary hover:text-primary/80 transition-colors">
                <ExternalLink className="h-3 w-3" />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}

        <div className="pt-2 text-center">
          <a href="/app/transactions" className="text-sm text-primary hover:text-primary/80 transition-colors">
            View all transactions →
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

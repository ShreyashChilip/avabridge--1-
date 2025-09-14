"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Shield, TrendingUp, Users, ExternalLink } from "lucide-react"

export function ValidatorList() {
  const validators = [
    {
      name: "Avalanche Foundation",
      apy: 15.2,
      commission: 2.0,
      totalStaked: "12.5M AVAX",
      uptime: 99.8,
      delegators: 1247,
      status: "active",
      description: "Official Avalanche Foundation validator with highest security standards",
    },
    {
      name: "Trader Joe Validator",
      apy: 15.5,
      commission: 1.5,
      totalStaked: "8.3M AVAX",
      uptime: 99.9,
      delegators: 892,
      status: "active",
      description: "High-performance validator operated by Trader Joe DEX team",
    },
    {
      name: "Benqi Validator",
      apy: 14.8,
      commission: 2.5,
      totalStaked: "6.7M AVAX",
      uptime: 99.7,
      delegators: 634,
      status: "active",
      description: "Reliable validator from the Benqi lending protocol team",
    },
    {
      name: "Aave Validator",
      apy: 14.9,
      commission: 2.2,
      totalStaked: "5.1M AVAX",
      uptime: 99.6,
      delegators: 423,
      status: "active",
      description: "Institutional-grade validator backed by Aave protocol",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-primary text-primary-foreground"
      case "inactive":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5" />
          <span>Available Validators</span>
        </CardTitle>
        <CardDescription>Choose from our curated list of high-performance validators</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {validators.map((validator, index) => (
          <div key={index} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <Shield className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground">{validator.name}</h3>
                  <p className="text-sm text-muted-foreground">{validator.description}</p>
                </div>
              </div>
              <Badge className={getStatusColor(validator.status)}>{validator.status}</Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">APY</p>
                <p className="font-semibold text-primary">{validator.apy}%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Commission</p>
                <p className="font-semibold">{validator.commission}%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total Staked</p>
                <p className="font-semibold">{validator.totalStaked}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Delegators</p>
                <p className="font-semibold">{validator.delegators}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uptime</span>
                <span>{validator.uptime}%</span>
              </div>
              <Progress value={validator.uptime} className="h-2" />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{validator.delegators} delegators</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>{validator.apy}% APY</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="flex items-center space-x-1 bg-transparent">
                <span>View Details</span>
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

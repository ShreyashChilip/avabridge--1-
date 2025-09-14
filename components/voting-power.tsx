"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Zap, Users, Info, TrendingUp } from "lucide-react"
import { useGovernance } from "@/hooks/use-governance"

export function VotingPower() {
  const { isConnected } = useAccount()
  const [delegateAddress, setDelegateAddress] = useState("")
  const [isDelegateDialogOpen, setIsDelegateDialogOpen] = useState(false)

  const {
    votingPower,
    delegatedPower,
    totalDelegated,
    delegate,
    undelegate,
    isLoading,
    votingHistory,
    delegationHistory,
  } = useGovernance()

  const handleDelegate = async () => {
    if (!delegateAddress) return
    await delegate(delegateAddress)
    setDelegateAddress("")
    setIsDelegateDialogOpen(false)
  }

  const handleUndelegate = async () => {
    await undelegate()
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Voting Power</CardTitle>
          <CardDescription>Connect wallet to view voting power</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Zap className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Connect your wallet to participate in governance</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="h-5 w-5" />
          <span>Voting Power</span>
        </CardTitle>
        <CardDescription>Your governance participation and delegation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Voting Power */}
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <h3 className="text-sm font-medium mb-3">Your Voting Power</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Direct Power:</span>
              <span className="font-medium">{votingPower} AVAX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delegated to You:</span>
              <span className="font-medium">{delegatedPower} AVAX</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-medium">
              <span>Total Voting Power:</span>
              <span className="text-primary">
                {(Number.parseFloat(votingPower) + Number.parseFloat(delegatedPower)).toFixed(4)} AVAX
              </span>
            </div>
          </div>
        </div>

        {/* Delegation Status */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Delegation</h3>
          {totalDelegated === "0.0000" ? (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground mb-3">You haven't delegated your voting power</p>
              <Dialog open={isDelegateDialogOpen} onOpenChange={setIsDelegateDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Delegate Votes</span>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Delegate Voting Power</DialogTitle>
                    <DialogDescription>
                      Delegate your voting power to another address. You can undelegate at any time.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="delegateAddress">Delegate Address</Label>
                      <Input
                        id="delegateAddress"
                        placeholder="0x..."
                        value={delegateAddress}
                        onChange={(e) => setDelegateAddress(e.target.value)}
                      />
                    </div>

                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Info className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">Delegation Info</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Delegating allows another address to vote with your power. You retain ownership of your tokens.
                      </p>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsDelegateDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleDelegate} disabled={!delegateAddress || isLoading}>
                        {isLoading ? "Delegating..." : "Delegate"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ) : (
            <div className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Delegated Power</span>
                <Badge variant="secondary">{totalDelegated} AVAX</Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Your voting power is delegated to another address</p>
              <Button size="sm" variant="outline" onClick={handleUndelegate} disabled={isLoading}>
                {isLoading ? "Undelegating..." : "Undelegate"}
              </Button>
            </div>
          )}
        </div>

        {/* Voting History */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Recent Votes</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {votingHistory.length > 0 ? (
              votingHistory.map((vote, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded border border-border">
                  <div>
                    <p className="text-sm font-medium">{vote.proposalTitle}</p>
                    <p className="text-xs text-muted-foreground">{vote.date}</p>
                  </div>
                  <Badge
                    className={
                      vote.support ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"
                    }
                  >
                    {vote.support ? "For" : "Against"}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground">No voting history yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Governance Stats */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Your Governance Stats</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-muted-foreground">Proposals Voted</p>
              <p className="font-bold text-lg">{votingHistory.length}</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-muted-foreground">Participation Rate</p>
              <p className="font-bold text-lg">{votingHistory.length > 0 ? "85%" : "0%"}</p>
            </div>
          </div>
        </div>

        {/* Governance Rewards */}
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Governance Rewards</span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">Earn rewards for active participation in governance</p>
          <div className="flex justify-between items-center">
            <span className="text-sm">Pending Rewards:</span>
            <span className="font-medium">0.0000 AVAX</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

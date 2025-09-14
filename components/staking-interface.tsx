"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Info, Loader2, Coins, TrendingUp, Shield } from "lucide-react"
import { useStaking } from "@/hooks/use-staking"

export function StakingInterface() {
  const { isConnected } = useAccount()
  const [stakeAmount, setStakeAmount] = useState("")
  const [unstakeAmount, setUnstakeAmount] = useState("")
  const [selectedValidator, setSelectedValidator] = useState("")

  const {
    stake,
    unstake,
    claimRewards,
    isLoading,
    userStaked,
    userRewards,
    liquidTokenBalance,
    stakingAPY,
    totalStaked,
    unstakingPeriod,
  } = useStaking()

  const handleStake = async () => {
    if (!stakeAmount || !selectedValidator) return
    await stake(stakeAmount, selectedValidator)
    setStakeAmount("")
  }

  const handleUnstake = async () => {
    if (!unstakeAmount) return
    await unstake(unstakeAmount)
    setUnstakeAmount("")
  }

  const handleClaimRewards = async () => {
    await claimRewards()
  }

  const calculateStakingRewards = (amount: string) => {
    if (!amount) return "0"
    const amountNum = Number.parseFloat(amount)
    return ((amountNum * stakingAPY) / 100).toFixed(4)
  }

  const estimatedRewards = calculateStakingRewards(stakeAmount)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Coins className="h-5 w-5" />
          <span>Liquid Staking</span>
          <Badge variant="secondary" className="text-xs">
            {stakingAPY.toFixed(1)}% APY
          </Badge>
        </CardTitle>
        <CardDescription>Stake AVAX to earn rewards while maintaining liquidity through sAVAX tokens</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="stake" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="stake">Stake</TabsTrigger>
            <TabsTrigger value="unstake">Unstake</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="stake" className="space-y-6">
            {/* Validator Selection */}
            <div className="space-y-2">
              <Label htmlFor="validator">Select Validator</Label>
              <select
                id="validator"
                value={selectedValidator}
                onChange={(e) => setSelectedValidator(e.target.value)}
                className="w-full p-3 border border-border rounded-md bg-background text-foreground"
              >
                <option value="">Choose a validator...</option>
                <option value="avalanche-foundation">Avalanche Foundation (15.2% APY)</option>
                <option value="benqi-validator">Benqi Validator (14.8% APY)</option>
                <option value="trader-joe-validator">Trader Joe Validator (15.5% APY)</option>
                <option value="aave-validator">Aave Validator (14.9% APY)</option>
              </select>
            </div>

            {/* Stake Amount */}
            <div className="space-y-2">
              <Label htmlFor="stakeAmount">Stake Amount (AVAX)</Label>
              <div className="relative">
                <Input
                  id="stakeAmount"
                  type="number"
                  placeholder="0.00"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  className="pr-20"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute inset-y-0 right-0 px-3 text-xs"
                  onClick={() => setStakeAmount("10")} // Simulate max balance
                >
                  MAX
                </Button>
              </div>
              {isConnected && (
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Available: 10.0000 AVAX</span>
                  {stakeAmount && <span>≈ ${(Number.parseFloat(stakeAmount) * 35).toFixed(2)} USD</span>}
                </div>
              )}
            </div>

            {/* Staking Preview */}
            {stakeAmount && selectedValidator && (
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Staking Preview</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stake Amount:</span>
                    <span>{stakeAmount} AVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">You'll receive:</span>
                    <span className="text-primary font-medium">{stakeAmount} sAVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Annual Rewards:</span>
                    <span className="text-primary font-medium">+{estimatedRewards} AVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Unstaking Period:</span>
                    <span>{unstakingPeriod} days</span>
                  </div>
                </div>
              </div>
            )}

            {/* Stake Button */}
            <Button
              onClick={handleStake}
              disabled={!isConnected || !stakeAmount || !selectedValidator || isLoading}
              className="w-full flex items-center justify-center space-x-2"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Staking...</span>
                </>
              ) : (
                <>
                  <span>Stake AVAX</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>

            {!isConnected && (
              <p className="text-center text-sm text-muted-foreground">Connect your wallet to start staking</p>
            )}
          </TabsContent>

          <TabsContent value="unstake" className="space-y-6">
            {/* User Staking Info */}
            {isConnected && (
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h3 className="text-sm font-medium mb-3">Your Staking Position</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Staked:</span>
                    <span>{userStaked} AVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Liquid Tokens:</span>
                    <span>{liquidTokenBalance} sAVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pending Rewards:</span>
                    <span className="text-primary font-medium">+{userRewards} AVAX</span>
                  </div>
                </div>
              </div>
            )}

            {/* Unstake Amount */}
            <div className="space-y-2">
              <Label htmlFor="unstakeAmount">Unstake Amount (sAVAX)</Label>
              <div className="relative">
                <Input
                  id="unstakeAmount"
                  type="number"
                  placeholder="0.00"
                  value={unstakeAmount}
                  onChange={(e) => setUnstakeAmount(e.target.value)}
                  className="pr-20"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute inset-y-0 right-0 px-3 text-xs"
                  onClick={() => setUnstakeAmount(liquidTokenBalance)}
                >
                  MAX
                </Button>
              </div>
              {isConnected && (
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Available: {liquidTokenBalance} sAVAX</span>
                  {unstakeAmount && (
                    <span>
                      ≈ {unstakeAmount} AVAX after {unstakingPeriod} days
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Unstaking Warning */}
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium text-destructive">Unstaking Period</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Unstaking requires a {unstakingPeriod}-day waiting period. Your AVAX will be locked during this time.
              </p>
            </div>

            {/* Unstake Button */}
            <Button
              onClick={handleUnstake}
              disabled={
                !isConnected ||
                !unstakeAmount ||
                isLoading ||
                Number.parseFloat(unstakeAmount) > Number.parseFloat(liquidTokenBalance)
              }
              className="w-full flex items-center justify-center space-x-2"
              size="lg"
              variant="outline"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>Unstake sAVAX</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            {/* Rewards Summary */}
            {isConnected && (
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h3 className="text-sm font-medium mb-3">Rewards Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pending Rewards:</span>
                    <span className="text-primary font-medium">{userRewards} AVAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">USD Value:</span>
                    <span>${(Number.parseFloat(userRewards) * 35).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current APY:</span>
                    <span>{stakingAPY.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Rewards Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Next Reward Distribution</span>
                <span>2 days remaining</span>
              </div>
              <Progress value={65} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Rewards are distributed every 7 days based on your staking participation
              </p>
            </div>

            {/* Claim Rewards Button */}
            <Button
              onClick={handleClaimRewards}
              disabled={!isConnected || Number.parseFloat(userRewards) === 0 || isLoading}
              className="w-full flex items-center justify-center space-x-2"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Claiming...</span>
                </>
              ) : (
                <>
                  <TrendingUp className="h-4 w-4" />
                  <span>Claim {userRewards} AVAX Rewards</span>
                </>
              )}
            </Button>

            {Number.parseFloat(userRewards) === 0 && isConnected && (
              <p className="text-center text-sm text-muted-foreground">No rewards available to claim yet</p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

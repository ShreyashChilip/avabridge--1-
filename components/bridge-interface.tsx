"use client"

import { useState, useEffect } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Info, Loader2, TrendingUp, Shield, Zap } from "lucide-react"
import { useBridge } from "@/hooks/use-bridge"
import { useReceiverClaims } from "@/hooks/use-receiver-claims"
import { useToast } from "@/hooks/use-toast"
import { priceService } from "@/lib/price-service"

export function BridgeInterface() {
  const { isConnected } = useAccount()
  const [amount, setAmount] = useState("")
  const [selectedSubnet, setSelectedSubnet] = useState("")
  const [selectedProtocol, setSelectedProtocol] = useState<"auto" | "aave" | "benqi">("auto")
  const [protocolAPYs, setProtocolAPYs] = useState({ aave: { apy: 0, tvl: 0 }, benqi: { apy: 0, tvl: 0 } })
  const [avaxPrice, setAvaxPrice] = useState(0)
  const { deposit, withdraw, isLoading, userBalance, estimatedYield, totalDeposited, totalYieldEarned } = useBridge()
  // TODO: Replace with real messageIds from backend or event logs
  const messageIds: string[] = []
  const { claims, claim } = useReceiverClaims(messageIds)
  const { toast } = useToast()

  useEffect(() => {
    const loadProtocolData = async () => {
      try {
        const [apyData, priceData] = await Promise.all([priceService.getProtocolAPYs(), priceService.getPrice("AVAX")])
        setProtocolAPYs(apyData)
        setAvaxPrice(priceData.price)
      } catch (error) {
        console.error("Failed to load protocol data:", error)
      }
    }

    loadProtocolData()

    // Update data every 30 seconds
    const interval = setInterval(loadProtocolData, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleBridge = async () => {
    if (!amount || !selectedSubnet) return
    toast({ title: "Depositing...", description: "Your deposit is being processed." })
    try {
      await deposit(amount, selectedProtocol)
      toast({ title: "Deposit Success", description: "Your deposit was successful." })
    } catch (e) {
      toast({ title: "Deposit Failed", description: "There was an error processing your deposit." })
    }
  }

  const handleWithdraw = async () => {
    if (!amount) return
    toast({ title: "Withdrawing...", description: "Your withdrawal is being processed." })
    try {
      await withdraw(amount)
      toast({ title: "Withdraw Success", description: "Your withdrawal was successful." })
    } catch (e) {
      toast({ title: "Withdraw Failed", description: "There was an error processing your withdrawal." })
    }
  }

  const subnets = [
    {
      id: "gaming-subnet",
      name: "Gaming Subnet",
      apy: `${Math.max(protocolAPYs.aave.apy, protocolAPYs.benqi.apy).toFixed(1)}%`,
      description: "High-performance gaming applications",
    },
    {
      id: "defi-subnet",
      name: "DeFi Subnet",
      apy: `${((protocolAPYs.aave.apy + protocolAPYs.benqi.apy) / 2).toFixed(1)}%`,
      description: "Decentralized finance protocols",
    },
    {
      id: "enterprise-subnet",
      name: "Enterprise Subnet",
      apy: `${Math.min(protocolAPYs.aave.apy, protocolAPYs.benqi.apy).toFixed(1)}%`,
      description: "Enterprise-grade applications",
    },
  ]

  const calculateEstimatedYield = () => {
    if (!amount) return "0"
    const amountNum = Number.parseFloat(amount)
    let apy = 0

    if (selectedProtocol === "aave") {
      apy = protocolAPYs.aave.apy
    } else if (selectedProtocol === "benqi") {
      apy = protocolAPYs.benqi.apy
    } else {
      apy = Math.max(protocolAPYs.aave.apy, protocolAPYs.benqi.apy)
    }

    return ((amountNum * apy) / 100).toFixed(4)
  }

  const estimatedYieldAmount = calculateEstimatedYield()
  const usdValue = amount ? (Number.parseFloat(amount) * avaxPrice).toFixed(2) : "0"

  return (
    <section id="bridge" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Bridge Your Liquidity</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect your subnet assets to real Avalanche DeFi protocols (Aave V3 & Benqi) and start earning yield with
            live market rates.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="bridge" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="bridge">Bridge & Deposit</TabsTrigger>
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
            </TabsList>

            <TabsContent value="bridge">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>Liquidity Bridge</span>
                    <Badge variant="outline" className="text-xs">
                      AVAX ${avaxPrice.toFixed(2)}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Bridge your subnet tokens to access real Avalanche DeFi yield opportunities
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Real Protocol Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="protocol">DeFi Protocol</Label>
                    <Select
                      value={selectedProtocol}
                      onValueChange={(value: "auto" | "aave" | "benqi") => setSelectedProtocol(value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select protocol" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">
                          <div className="flex items-center space-x-2">
                            <Zap className="h-4 w-4" />
                            <span>Auto (Best APY)</span>
                            <Badge variant="secondary" className="ml-2">
                              {Math.max(protocolAPYs.aave.apy, protocolAPYs.benqi.apy).toFixed(1)}%
                            </Badge>
                          </div>
                        </SelectItem>
                        <SelectItem value="aave">
                          <div className="flex items-center space-x-2">
                            <Shield className="h-4 w-4" />
                            <span>Aave V3</span>
                            <Badge variant="secondary" className="ml-2">
                              {protocolAPYs.aave.apy.toFixed(1)}%
                            </Badge>
                          </div>
                        </SelectItem>
                        <SelectItem value="benqi">
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="h-4 w-4" />
                            <span>Benqi</span>
                            <Badge variant="secondary" className="ml-2">
                              {protocolAPYs.benqi.apy.toFixed(1)}%
                            </Badge>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Subnet Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="subnet">Source Subnet</Label>
                    <Select value={selectedSubnet} onValueChange={(val) => {
                      setSelectedSubnet(val)
                      toast({ title: "Subnet changed", description: `Now using subnet: ${val}` })
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your subnet" />
                      </SelectTrigger>
                      <SelectContent>
                        {subnets.map((subnet) => (
                          <SelectItem key={subnet.id} value={subnet.id}>
                            <div className="flex flex-col items-start">
                              <div className="flex items-center space-x-2">
                                <span>{subnet.name}</span>
                                <Badge variant="secondary">{subnet.apy} APY</Badge>
                              </div>
                              <span className="text-xs text-muted-foreground">{subnet.description}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amount Input */}
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (AVAX)</Label>
                    <div className="relative">
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="pr-16"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <span className="text-sm text-muted-foreground">AVAX</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      {isConnected && <span>Balance: {userBalance} AVAX</span>}
                      {amount && <span>≈ ${usdValue} USD</span>}
                    </div>
                  </div>

                  {/* Real Yield Estimation */}
                  {amount && selectedSubnet && (
                    <div className="rounded-lg border border-border bg-muted/50 p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Info className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Live Yield Estimation</span>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Deposit Amount:</span>
                          <span>
                            {amount} AVAX (${usdValue})
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Protocol:</span>
                          <span className="capitalize">
                            {selectedProtocol === "auto" ? "Best APY" : selectedProtocol}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Annual Yield:</span>
                          <span className="text-accent font-medium">+{estimatedYieldAmount} AVAX</span>
                        </div>
                        <div className="flex justify-between font-medium">
                          <span>Total After 1 Year:</span>
                          <span>
                            {(Number.parseFloat(amount || "0") + Number.parseFloat(estimatedYieldAmount)).toFixed(4)}{" "}
                            AVAX
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bridge Button */}
                  <Button
                    onClick={handleBridge}
                    disabled={!isConnected || !amount || !selectedSubnet || isLoading}
                    className="w-full flex items-center justify-center space-x-2"
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Bridge to DeFi</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  {!isConnected && (
                    <p className="text-center text-sm text-muted-foreground">Connect your wallet to start bridging</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="withdraw">
              <Card>
                <CardHeader>
                  <CardTitle>Withdraw from DeFi</CardTitle>
                  <CardDescription>Withdraw your deposited funds plus earned yield back to your wallet</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* User Balance Display */}
                  {isConnected && (
                    <div className="rounded-lg border border-border bg-muted/50 p-4">
                      <h3 className="text-sm font-medium mb-2">Your DeFi Position</h3>
                      {claims.length === 0 && (
                        <div className="text-sm text-muted-foreground">No claimable funds yet.</div>
                      )}
                      {claims.map((c) => (
                        <div key={c.messageId} className="flex justify-between items-center mb-2">
                          <div>
                            <div>Claimable: {parseFloat(c.processed.totalAmount) / 1e18} AVAX</div>
                            <div className="text-xs text-muted-foreground">Message ID: {c.messageId}</div>
                          </div>
                          <Button
                            onClick={async () => {
                              toast({ title: "Withdrawing...", description: "Claiming your funds." })
                              try {
                                await claim(c.messageId)
                                toast({ title: "Success", description: "Funds claimed to your wallet!" })
                              } catch (e) {
                                toast({ title: "Error", description: "Claim failed." })
                              }
                            }}
                            disabled={c.claimed}
                          >
                            {c.claimed ? "Claimed" : "Claim"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Withdrawal Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="withdrawAmount">Withdrawal Amount (AVAX)</Label>
                    <div className="relative">
                      <Input
                        id="withdrawAmount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="pr-20"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute inset-y-0 right-0 px-3 text-xs"
                        onClick={() => setAmount(userBalance)}
                      >
                        MAX
                      </Button>
                    </div>
                    {amount && (
                      <p className="text-xs text-muted-foreground">
                        ≈ ${(Number.parseFloat(amount) * avaxPrice).toFixed(2)} USD
                      </p>
                    )}
                  </div>

                  {/* Withdraw Button */}
                  <Button
                    onClick={handleWithdraw}
                    disabled={
                      !isConnected ||
                      !amount ||
                      isLoading ||
                      Number.parseFloat(amount || "0") > Number.parseFloat(userBalance)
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
                        <span>Withdraw to Wallet</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  {!isConnected && (
                    <p className="text-center text-sm text-muted-foreground">Connect your wallet to withdraw funds</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}

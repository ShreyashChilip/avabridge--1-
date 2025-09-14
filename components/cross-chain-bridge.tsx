"use client"

import { useState, useEffect } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ArrowUpDown, Info, Loader2, AlertTriangle, CheckCircle } from "lucide-react"
import { useCrossChainBridge } from "@/hooks/use-cross-chain-bridge"

export function CrossChainBridge() {
  const { isConnected } = useAccount()
  const [amount, setAmount] = useState("")
  const [fromChain, setFromChain] = useState("")
  const [toChain, setToChain] = useState("")
  const [selectedToken, setSelectedToken] = useState("")

  const {
    bridge,
    estimateFees,
    isLoading,
    bridgeFee,
    estimatedTime,
    supportedTokens,
    chainBalances,
    recentTransactions,
  } = useCrossChainBridge()

  const [feeEstimate, setFeeEstimate] = useState({
    bridgeFee: "0.001",
    gasFee: "0.002",
    total: "0.003",
  })

  const chains = [
    {
      id: "avalanche-c-chain",
      name: "Avalanche C-Chain",
      symbol: "AVAX",
      logo: "/avalanche-logo-abstract.png",
      color: "bg-red-500",
    },
    {
      id: "gaming-subnet",
      name: "Gaming Subnet",
      symbol: "GAME",
      logo: "/placeholder.svg?height=32&width=32&text=GAME",
      color: "bg-blue-500",
    },
    {
      id: "defi-subnet",
      name: "DeFi Subnet",
      symbol: "DEFI",
      logo: "/placeholder.svg?height=32&width=32&text=DEFI",
      color: "bg-green-500",
    },
    {
      id: "enterprise-subnet",
      name: "Enterprise Subnet",
      symbol: "ENT",
      logo: "/placeholder.svg?height=32&width=32&text=ENT",
      color: "bg-purple-500",
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      logo: "/placeholder.svg?height=32&width=32&text=ETH",
      color: "bg-gray-600",
    },
    {
      id: "polygon",
      name: "Polygon",
      symbol: "MATIC",
      logo: "/placeholder.svg?height=32&width=32&text=MATIC",
      color: "bg-purple-600",
    },
  ]

  const tokens = [
    { symbol: "AVAX", name: "Avalanche", decimals: 18 },
    { symbol: "USDC", name: "USD Coin", decimals: 6 },
    { symbol: "USDT", name: "Tether USD", decimals: 6 },
    { symbol: "WETH", name: "Wrapped Ethereum", decimals: 18 },
    { symbol: "JOE", name: "Trader Joe", decimals: 18 },
    { symbol: "QI", name: "Benqi", decimals: 18 },
  ]

  useEffect(() => {
    if (amount && fromChain && toChain && selectedToken) {
      // Simulate fee estimation
      const baseFee = Number.parseFloat(amount) * 0.001
      const gasFee = fromChain === "ethereum" ? 0.015 : 0.002
      setFeeEstimate({
        bridgeFee: baseFee.toFixed(6),
        gasFee: gasFee.toFixed(6),
        total: (baseFee + gasFee).toFixed(6),
      })
    }
  }, [amount, fromChain, toChain, selectedToken])

  const handleBridge = async () => {
    if (!amount || !fromChain || !toChain || !selectedToken) return
    await bridge(amount, fromChain, toChain, selectedToken)
    setAmount("")
  }

  const swapChains = () => {
    const temp = fromChain
    setFromChain(toChain)
    setToChain(temp)
  }

  const getChainById = (id: string) => chains.find((chain) => chain.id === id)

  const getEstimatedTime = () => {
    if (!fromChain || !toChain) return "~"
    if (fromChain === "ethereum" || toChain === "ethereum") return "15-30 min"
    if (fromChain.includes("subnet") || toChain.includes("subnet")) return "2-5 min"
    return "5-10 min"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ArrowUpDown className="h-5 w-5" />
          <span>Cross-Chain Bridge</span>
          <Badge variant="secondary" className="text-xs">
            Multi-Chain
          </Badge>
        </CardTitle>
        <CardDescription>Bridge assets between Avalanche subnets and other blockchains</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Token Selection */}
        <div className="space-y-2">
          <Label htmlFor="token">Select Token</Label>
          <Select value={selectedToken} onValueChange={setSelectedToken}>
            <SelectTrigger>
              <SelectValue placeholder="Choose token to bridge" />
            </SelectTrigger>
            <SelectContent>
              {tokens.map((token) => (
                <SelectItem key={token.symbol} value={token.symbol}>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground">
                      {token.symbol.charAt(0)}
                    </div>
                    <span>
                      {token.name} ({token.symbol})
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* From Chain */}
        <div className="space-y-2">
          <Label htmlFor="fromChain">From</Label>
          <Select value={fromChain} onValueChange={setFromChain}>
            <SelectTrigger>
              <SelectValue placeholder="Select source chain" />
            </SelectTrigger>
            <SelectContent>
              {chains.map((chain) => (
                <SelectItem key={chain.id} value={chain.id}>
                  <div className="flex items-center space-x-2">
                    <div className={`w-6 h-6 rounded-full ${chain.color}`} />
                    <span>{chain.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fromChain && isConnected && (
            <p className="text-xs text-muted-foreground">
              Balance: {chainBalances[fromChain] || "0.0000"} {getChainById(fromChain)?.symbol}
            </p>
          )}
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <Button variant="outline" size="sm" onClick={swapChains} className="rounded-full p-2 bg-transparent">
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        </div>

        {/* To Chain */}
        <div className="space-y-2">
          <Label htmlFor="toChain">To</Label>
          <Select value={toChain} onValueChange={setToChain}>
            <SelectTrigger>
              <SelectValue placeholder="Select destination chain" />
            </SelectTrigger>
            <SelectContent>
              {chains
                .filter((chain) => chain.id !== fromChain)
                .map((chain) => (
                  <SelectItem key={chain.id} value={chain.id}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded-full ${chain.color}`} />
                      <span>{chain.name}</span>
                    </div>
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <Label htmlFor="amount">Amount</Label>
          <div className="relative">
            <Input
              id="amount"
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
              onClick={() => setAmount(chainBalances[fromChain] || "0")}
            >
              MAX
            </Button>
          </div>
          {amount && selectedToken && (
            <p className="text-xs text-muted-foreground">
              ≈ $
              {(
                Number.parseFloat(amount) * (selectedToken === "AVAX" ? 35 : selectedToken === "USDC" ? 1 : 1800)
              ).toFixed(2)}{" "}
              USD
            </p>
          )}
        </div>

        {/* Bridge Summary */}
        {amount && fromChain && toChain && selectedToken && (
          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Info className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Bridge Summary</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">You'll send:</span>
                <span>
                  {amount} {selectedToken} on {getChainById(fromChain)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">You'll receive:</span>
                <span>
                  {(Number.parseFloat(amount) - Number.parseFloat(feeEstimate.total)).toFixed(6)} {selectedToken} on{" "}
                  {getChainById(toChain)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bridge Fee:</span>
                <span>
                  {feeEstimate.bridgeFee} {selectedToken}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gas Fee:</span>
                <span>
                  {feeEstimate.gasFee} {getChainById(fromChain)?.symbol}
                </span>
              </div>
              <div className="flex justify-between font-medium border-t border-border pt-2">
                <span>Estimated Time:</span>
                <span>{getEstimatedTime()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Security Notice */}
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Secure Bridge</span>
          </div>
          <p className="text-sm text-muted-foreground">
            All bridges are secured by Avalanche's Interchain Messaging (ICM) protocol with multi-signature validation.
          </p>
        </div>

        {/* Bridge Button */}
        <Button
          onClick={handleBridge}
          disabled={!isConnected || !amount || !fromChain || !toChain || !selectedToken || isLoading}
          className="w-full flex items-center justify-center space-x-2"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Bridging...</span>
            </>
          ) : (
            <>
              <span>Bridge {selectedToken}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>

        {!isConnected && (
          <p className="text-center text-sm text-muted-foreground">Connect your wallet to start bridging</p>
        )}

        {/* Warning for high fees */}
        {fromChain === "ethereum" && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">High Gas Fees</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Ethereum gas fees are currently high. Consider bridging larger amounts to optimize costs.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

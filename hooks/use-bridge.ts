"use client"

import { useState, useEffect } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi"
import { parseEther, formatEther } from "viem"
import { priceService } from "@/lib/price-service"

const SENDER_ABI = [
  {
    inputs: [],
    name: "deposit",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ name: "amount", type: "uint256" }],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserBalance",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserTotalDeposited",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserTotalYield",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

const SENDER_CONTRACT_ADDRESS = "0x1234567890123456789012345678901234567890" // Replace with real address

export function useBridge() {
  const { address, isConnected } = useAccount()
  const [userBalance, setUserBalance] = useState("0.0000")
  const [totalDeposited, setTotalDeposited] = useState("0.0000")
  const [totalYieldEarned, setTotalYieldEarned] = useState("0.0000")
  const [estimatedYield, setEstimatedYield] = useState("0.0000")
  const [protocolAPYs, setProtocolAPYs] = useState({ aave: 0, benqi: 0 })

  const { writeContract, data: hash, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const { data: contractBalance } = useReadContract({
    address: SENDER_CONTRACT_ADDRESS,
    abi: SENDER_ABI,
    functionName: "getUserBalance",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const { data: contractTotalDeposited } = useReadContract({
    address: SENDER_CONTRACT_ADDRESS,
    abi: SENDER_ABI,
    functionName: "getUserTotalDeposited",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const { data: contractYieldEarned } = useReadContract({
    address: SENDER_CONTRACT_ADDRESS,
    abi: SENDER_ABI,
    functionName: "getUserTotalYield",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const isLoading = isPending || isConfirming

  useEffect(() => {
    if (contractBalance) {
      setUserBalance(formatEther(contractBalance))
    }
    if (contractTotalDeposited) {
      setTotalDeposited(formatEther(contractTotalDeposited))
    }
    if (contractYieldEarned) {
      setTotalYieldEarned(formatEther(contractYieldEarned))
    }
  }, [contractBalance, contractTotalDeposited, contractYieldEarned])

  useEffect(() => {
    const loadProtocolData = async () => {
      try {
        const apyData = await priceService.getProtocolAPYs()
        setProtocolAPYs({
          aave: apyData.aave.apy,
          benqi: apyData.benqi.apy,
        })
      } catch (error) {
        console.error("Failed to load protocol APYs:", error)
      }
    }

    loadProtocolData()
  }, [])

  // Reset balances when disconnected
  useEffect(() => {
    if (!isConnected) {
      setUserBalance("0.0000")
      setTotalDeposited("0.0000")
      setTotalYieldEarned("0.0000")
      setEstimatedYield("0.0000")
    }
  }, [isConnected])

  const deposit = async (amount: string, protocol: "auto" | "aave" | "benqi" = "auto") => {
    if (!isConnected || !amount) return

    try {
      const value = parseEther(amount)

      // Calculate estimated yield based on selected protocol
      const selectedAPY =
        protocol === "aave"
          ? protocolAPYs.aave
          : protocol === "benqi"
            ? protocolAPYs.benqi
            : Math.max(protocolAPYs.aave, protocolAPYs.benqi)

      const yieldAmount = ((Number.parseFloat(amount) * selectedAPY) / 100).toFixed(4)
      setEstimatedYield(yieldAmount)

      // Call real smart contract
      writeContract({
        address: SENDER_CONTRACT_ADDRESS,
        abi: SENDER_ABI,
        functionName: "deposit",
        args: [],
        value,
      })
    } catch (error) {
      console.error("Deposit failed:", error)
      throw error
    }
  }

  const withdraw = async (amount: string) => {
    if (!isConnected || !amount) return

    try {
      const value = parseEther(amount)

      // Call real smart contract withdraw function
      writeContract({
        address: SENDER_CONTRACT_ADDRESS,
        abi: SENDER_ABI,
        functionName: "withdraw",
        args: [value],
      })
    } catch (error) {
      console.error("Withdrawal failed:", error)
      throw error
    }
  }

  const calculateEstimatedYield = (amount: string, protocol: "auto" | "aave" | "benqi" = "auto") => {
    if (!amount) return "0.0000"

    const amountNum = Number.parseFloat(amount)
    let apy = 0

    if (protocol === "aave") {
      apy = protocolAPYs.aave
    } else if (protocol === "benqi") {
      apy = protocolAPYs.benqi
    } else {
      apy = Math.max(protocolAPYs.aave, protocolAPYs.benqi)
    }

    return ((amountNum * apy) / 100).toFixed(4)
  }

  return {
    deposit,
    withdraw,
    userBalance,
    totalDeposited,
    totalYieldEarned,
    estimatedYield,
    protocolAPYs,
    calculateEstimatedYield,
    isLoading,
    isSuccess,
    isConnected,
  }
}

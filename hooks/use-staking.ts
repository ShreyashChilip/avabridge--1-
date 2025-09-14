"use client"

import { useState, useEffect } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi"
import { parseEther, formatEther } from "viem"

const STAKING_ABI = [
  {
    inputs: [{ name: "validator", type: "string" }],
    name: "stake",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ name: "amount", type: "uint256" }],
    name: "unstake",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "claimRewards",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserStaked",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getUserRewards",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getLiquidTokenBalance",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getStakingAPY",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getTotalStaked",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

const STAKING_CONTRACT_ADDRESS = "0x2345678901234567890123456789012345678901" // Replace with real address

export function useStaking() {
  const { address, isConnected } = useAccount()
  const [userStaked, setUserStaked] = useState("0.0000")
  const [userRewards, setUserRewards] = useState("0.0000")
  const [liquidTokenBalance, setLiquidTokenBalance] = useState("0.0000")
  const [stakingAPY, setStakingAPY] = useState(15.2)
  const [totalStaked, setTotalStaked] = useState("0")
  const [unstakingPeriod] = useState(14) // 14 days

  const { writeContract, data: hash, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const { data: contractUserStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getUserStaked",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const { data: contractUserRewards } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getUserRewards",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const { data: contractLiquidBalance } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getLiquidTokenBalance",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  })

  const { data: contractStakingAPY } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getStakingAPY",
  })

  const { data: contractTotalStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getTotalStaked",
  })

  const isLoading = isPending || isConfirming

  useEffect(() => {
    if (contractUserStaked) {
      setUserStaked(formatEther(contractUserStaked))
    }
    if (contractUserRewards) {
      setUserRewards(formatEther(contractUserRewards))
    }
    if (contractLiquidBalance) {
      setLiquidTokenBalance(formatEther(contractLiquidBalance))
    }
    if (contractStakingAPY) {
      setStakingAPY(Number(contractStakingAPY) / 100) // Convert from basis points
    }
    if (contractTotalStaked) {
      setTotalStaked(formatEther(contractTotalStaked))
    }
  }, [contractUserStaked, contractUserRewards, contractLiquidBalance, contractStakingAPY, contractTotalStaked])

  // Simulate data when not connected to contract
  useEffect(() => {
    if (isConnected && !contractUserStaked) {
      setUserStaked("5.2847")
      setUserRewards("0.2847")
      setLiquidTokenBalance("5.2847")
      setStakingAPY(15.2)
      setTotalStaked("45200000")
    } else if (!isConnected) {
      setUserStaked("0.0000")
      setUserRewards("0.0000")
      setLiquidTokenBalance("0.0000")
    }
  }, [isConnected, contractUserStaked])

  const stake = async (amount: string, validator: string) => {
    if (!isConnected || !amount || !validator) return

    try {
      const value = parseEther(amount)

      writeContract({
        address: STAKING_CONTRACT_ADDRESS,
        abi: STAKING_ABI,
        functionName: "stake",
        args: [validator],
        value,
      })
    } catch (error) {
      console.error("Staking failed:", error)
      throw error
    }
  }

  const unstake = async (amount: string) => {
    if (!isConnected || !amount) return

    try {
      const value = parseEther(amount)

      writeContract({
        address: STAKING_CONTRACT_ADDRESS,
        abi: STAKING_ABI,
        functionName: "unstake",
        args: [value],
      })
    } catch (error) {
      console.error("Unstaking failed:", error)
      throw error
    }
  }

  const claimRewards = async () => {
    if (!isConnected) return

    try {
      writeContract({
        address: STAKING_CONTRACT_ADDRESS,
        abi: STAKING_ABI,
        functionName: "claimRewards",
      })
    } catch (error) {
      console.error("Claiming rewards failed:", error)
      throw error
    }
  }

  return {
    stake,
    unstake,
    claimRewards,
    userStaked,
    userRewards,
    liquidTokenBalance,
    stakingAPY,
    totalStaked,
    unstakingPeriod,
    isLoading,
    isSuccess,
    isConnected,
  }
}

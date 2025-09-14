"use client"

import { useState, useEffect } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi"

const GOVERNANCE_ABI = [
  {
    inputs: [
      { name: "title", type: "string" },
      { name: "description", type: "string" },
      { name: "proposalType", type: "string" },
      { name: "category", type: "string" },
    ],
    name: "createProposal",
    outputs: [{ name: "proposalId", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { name: "proposalId", type: "uint256" },
      { name: "support", type: "bool" },
    ],
    name: "vote",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "delegatee", type: "address" }],
    name: "delegate",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "undelegate",
    outputs: [{ name: "success", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const

const GOVERNANCE_CONTRACT_ADDRESS = "0x4567890123456789012345678901234567890123" // Replace with real address

export function useGovernance() {
  const { address, isConnected } = useAccount()
  const [votingPower, setVotingPower] = useState("0.0000")
  const [delegatedPower, setDelegatedPower] = useState("0.0000")
  const [totalDelegated, setTotalDelegated] = useState("0.0000")
  const [minimumProposalThreshold] = useState("1000.0000")
  const [userVotes, setUserVotes] = useState<Record<string, string>>({})
  const [votingHistory, setVotingHistory] = useState<any[]>([])
  const [delegationHistory, setDelegationHistory] = useState<any[]>([])

  const { writeContract, data: hash, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const isLoading = isPending || isConfirming

  useEffect(() => {
    if (isConnected) {
      // Simulate loading user governance data
      setVotingPower("5247.8934")
      setDelegatedPower("1234.5678")
      setTotalDelegated("0.0000")
      setUserVotes({
        "AVB-001": "For",
        "AVB-003": "For",
      })
      setVotingHistory([
        {
          proposalId: "AVB-001",
          proposalTitle: "Reduce Bridge Fees by 25%",
          support: true,
          date: "2024-01-15",
        },
        {
          proposalId: "AVB-003",
          proposalTitle: "Treasury Allocation for Marketing",
          support: true,
          date: "2024-01-05",
        },
      ])
    } else {
      setVotingPower("0.0000")
      setDelegatedPower("0.0000")
      setTotalDelegated("0.0000")
      setUserVotes({})
      setVotingHistory([])
    }
  }, [isConnected])

  const createProposal = async (proposal: {
    title: string
    description: string
    type: string
    category: string
  }) => {
    if (!isConnected) return

    try {
      writeContract({
        address: GOVERNANCE_CONTRACT_ADDRESS,
        abi: GOVERNANCE_ABI,
        functionName: "createProposal",
        args: [proposal.title, proposal.description, proposal.type, proposal.category],
      })
    } catch (error) {
      console.error("Create proposal failed:", error)
      throw error
    }
  }

  const vote = async (proposalId: string, support: boolean) => {
    if (!isConnected) return

    try {
      const proposalIdNum = Number.parseInt(proposalId.split("-")[1])

      writeContract({
        address: GOVERNANCE_CONTRACT_ADDRESS,
        abi: GOVERNANCE_ABI,
        functionName: "vote",
        args: [BigInt(proposalIdNum), support],
      })

      // Update local state optimistically
      setUserVotes((prev) => ({
        ...prev,
        [proposalId]: support ? "For" : "Against",
      }))
    } catch (error) {
      console.error("Voting failed:", error)
      throw error
    }
  }

  const delegate = async (delegatee: string) => {
    if (!isConnected || !delegatee) return

    try {
      writeContract({
        address: GOVERNANCE_CONTRACT_ADDRESS,
        abi: GOVERNANCE_ABI,
        functionName: "delegate",
        args: [delegatee as `0x${string}`],
      })

      // Update local state optimistically
      setTotalDelegated(votingPower)
    } catch (error) {
      console.error("Delegation failed:", error)
      throw error
    }
  }

  const undelegate = async () => {
    if (!isConnected) return

    try {
      writeContract({
        address: GOVERNANCE_CONTRACT_ADDRESS,
        abi: GOVERNANCE_ABI,
        functionName: "undelegate",
      })

      // Update local state optimistically
      setTotalDelegated("0.0000")
    } catch (error) {
      console.error("Undelegation failed:", error)
      throw error
    }
  }

  return {
    createProposal,
    vote,
    delegate,
    undelegate,
    votingPower,
    delegatedPower,
    totalDelegated,
    minimumProposalThreshold,
    userVotes,
    votingHistory,
    delegationHistory,
    isLoading,
    isSuccess,
    isConnected,
  }
}

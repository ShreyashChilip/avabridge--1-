import { useAccount, useReadContract, useWriteContract } from "wagmi"
import { useState, useEffect } from "react"

const RECEIVER_ABI = [
  {
    inputs: [{ name: "messageId", type: "bytes32" }],
    name: "processedMessages",
    outputs: [
      { name: "user", type: "address" },
      { name: "originalAmount", type: "uint256" },
      { name: "yieldAmount", type: "uint256" },
      { name: "totalAmount", type: "uint256" },
      { name: "timestamp", type: "uint256" },
      { name: "processed", type: "bool" },
      { name: "protocol", type: "uint8" },
      { name: "avaxPriceAtDeposit", type: "uint256" }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [{ name: "messageId", type: "bytes32" }],
    name: "claimedMessages",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [{ name: "messageId", type: "bytes32" }],
    name: "claim",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  }
] as const

// You must set this to your deployed Receiver contract address
const RECEIVER_CONTRACT_ADDRESS = "0xYourReceiverContractAddress"

export function useReceiverClaims(messageIds: string[]) {
  const { address } = useAccount()
  const [claims, setClaims] = useState<any[]>([])
  const { writeContract } = useWriteContract()

  useEffect(() => {
    async function fetchClaims() {
      const results: any[] = []
      for (const messageId of messageIds) {
        // Read processed message
        const processed = await window.ethereum.request({
          method: "eth_call",
          params: [{
            to: RECEIVER_CONTRACT_ADDRESS,
            data: getProcessedMessageData(messageId)
          }, "latest"]
        })
        // Read claimed status
        const claimed = await window.ethereum.request({
          method: "eth_call",
          params: [{
            to: RECEIVER_CONTRACT_ADDRESS,
            data: getClaimedMessageData(messageId)
          }, "latest"]
        })
        // Parse and push
        results.push({ messageId, processed, claimed })
      }
      setClaims(results)
    }
    if (messageIds.length > 0) fetchClaims()
  }, [messageIds])

  // Helper: encode function data for processedMessages
  function getProcessedMessageData(messageId: string) {
    // keccak256("processedMessages(bytes32)") = 0x... (get selector)
    return "0x7e9e5e4e" + messageId.replace(/^0x/, "").padStart(64, "0")
  }
  // Helper: encode function data for claimedMessages
  function getClaimedMessageData(messageId: string) {
    // keccak256("claimedMessages(bytes32)") = 0x... (get selector)
    return "0x2e7ba6ef" + messageId.replace(/^0x/, "").padStart(64, "0")
  }

  // Claim function
  const claim = async (messageId: string) => {
    // Ensure messageId is 0x-prefixed and 66 chars (32 bytes)
    let hexId = messageId.startsWith("0x") ? messageId : `0x${messageId}`;
    if (hexId.length !== 66) {
      throw new Error("messageId must be 32 bytes (66 hex chars including 0x)");
    }
    writeContract({
      address: RECEIVER_CONTRACT_ADDRESS,
      abi: RECEIVER_ABI,
      functionName: "claim",
      args: [hexId as `0x${string}`]
    })
  }

  return { claims, claim }
}

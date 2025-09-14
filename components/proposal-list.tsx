"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileText, ThumbsUp, ThumbsDown, Users, Clock } from "lucide-react"
import { useGovernance } from "@/hooks/use-governance"

export function ProposalList() {
  const { isConnected } = useAccount()
  const [selectedProposal, setSelectedProposal] = useState<any>(null)
  const { vote, isLoading, userVotes } = useGovernance()

  const proposals = [
    {
      id: "AVB-001",
      title: "Reduce Bridge Fees by 25%",
      description:
        "This proposal aims to reduce cross-chain bridge fees from 0.1% to 0.075% to increase adoption and competitiveness. The reduction will be funded by treasury reserves and is expected to increase transaction volume by 40%.",
      fullDescription: `## Summary
This proposal seeks to reduce the current bridge fees from 0.1% to 0.075% across all supported chains.

## Rationale
- Current fees are higher than competitors
- Lower fees will drive more volume
- Increased volume will offset reduced fee percentage
- Treasury has sufficient reserves to support this change

## Implementation
- Update fee parameters in bridge contracts
- Deploy changes across all supported chains
- Monitor impact on revenue and volume

## Expected Outcomes
- 40% increase in bridge volume
- Improved competitive position
- Better user experience`,
      author: "0x1234...5678",
      status: "active",
      votesFor: 1247000,
      votesAgainst: 234000,
      totalVotes: 1481000,
      quorum: 2000000,
      endTime: "2024-01-20T18:00:00Z",
      category: "Economic",
      type: "Parameter Change",
      created: "2024-01-13T10:00:00Z",
    },
    {
      id: "AVB-002",
      title: "Add Polygon Bridge Support",
      description:
        "Integrate Polygon network into the cross-chain bridge to expand ecosystem reach and provide users with more bridging options.",
      fullDescription: `## Summary
This proposal requests the integration of Polygon network into our cross-chain bridge infrastructure.

## Technical Requirements
- Deploy bridge contracts on Polygon
- Implement Polygon-specific validation logic
- Add Polygon support to frontend
- Conduct security audits

## Benefits
- Access to Polygon's large user base
- Diversified revenue streams
- Enhanced ecosystem connectivity

## Timeline
- Development: 6-8 weeks
- Audit: 2-3 weeks
- Deployment: 1 week`,
      author: "0x2345...6789",
      status: "active",
      votesFor: 892000,
      votesAgainst: 156000,
      totalVotes: 1048000,
      quorum: 2000000,
      endTime: "2024-01-25T18:00:00Z",
      category: "Technical",
      type: "Protocol Upgrade",
      created: "2024-01-10T14:30:00Z",
    },
    {
      id: "AVB-003",
      title: "Treasury Allocation for Marketing",
      description:
        "Allocate 500,000 AVAX from treasury for marketing initiatives to increase protocol awareness and adoption.",
      fullDescription: `## Summary
Request allocation of 500,000 AVAX from protocol treasury for comprehensive marketing campaign.

## Proposed Allocation
- Influencer partnerships: 200,000 AVAX
- Conference sponsorships: 150,000 AVAX
- Content creation: 100,000 AVAX
- Community incentives: 50,000 AVAX

## Expected ROI
- 3x increase in protocol awareness
- 50% increase in new users
- Enhanced brand recognition

## Oversight
Marketing committee will oversee fund usage with monthly reports to community.`,
      author: "0x3456...7890",
      status: "executed",
      votesFor: 2100000,
      votesAgainst: 450000,
      totalVotes: 2550000,
      quorum: 2000000,
      endTime: "2024-01-05T18:00:00Z",
      category: "Community",
      type: "Treasury Allocation",
      created: "2023-12-28T09:00:00Z",
    },
  ]

  const handleVote = async (proposalId: string, support: boolean) => {
    await vote(proposalId, support)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-primary text-primary-foreground"
      case "executed":
        return "bg-green-500 text-white"
      case "failed":
        return "bg-destructive text-destructive-foreground"
      case "pending":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatTimeRemaining = (endTime: string) => {
    const end = new Date(endTime)
    const now = new Date()
    const diff = end.getTime() - now.getTime()

    if (diff <= 0) return "Ended"

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

    if (days > 0) return `${days}d ${hours}h remaining`
    return `${hours}h remaining`
  }

  const getVotingProgress = (proposal: any) => {
    const forPercentage = (proposal.votesFor / (proposal.votesFor + proposal.votesAgainst)) * 100
    const quorumPercentage = (proposal.totalVotes / proposal.quorum) * 100
    return { forPercentage, quorumPercentage }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5" />
          <span>All Proposals</span>
        </CardTitle>
        <CardDescription>Browse and vote on governance proposals</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {proposals.map((proposal, index) => {
          const { forPercentage, quorumPercentage } = getVotingProgress(proposal)
          const hasVoted = userVotes[proposal.id]

          return (
            <div key={index} className="border border-border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline" className="text-xs">
                    {proposal.id}
                  </Badge>
                  <Badge className={`${getStatusColor(proposal.status)} text-xs`}>{proposal.status}</Badge>
                  <Badge variant="secondary" className="text-xs">
                    {proposal.category}
                  </Badge>
                </div>
                {proposal.status === "active" && (
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{formatTimeRemaining(proposal.endTime)}</span>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-card-foreground mb-2">{proposal.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{proposal.description}</p>

                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>By {proposal.author}</span>
                  <span>•</span>
                  <span>{new Date(proposal.created).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{proposal.type}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Voting Results</span>
                  <span>{(proposal.totalVotes / 1000).toFixed(0)}K votes</span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-primary">
                      For: {(proposal.votesFor / 1000).toFixed(0)}K ({forPercentage.toFixed(1)}%)
                    </span>
                    <span className="text-destructive">
                      Against: {(proposal.votesAgainst / 1000).toFixed(0)}K ({(100 - forPercentage).toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={forPercentage} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Quorum Progress</span>
                    <span>
                      {quorumPercentage.toFixed(1)}% of {(proposal.quorum / 1000).toFixed(0)}K required
                    </span>
                  </div>
                  <Progress value={Math.min(quorumPercentage, 100)} className="h-1" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3" />
                    <span>{(proposal.totalVotes / 1000).toFixed(0)}K participants</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => setSelectedProposal(proposal)}>
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline">{proposal.id}</Badge>
                          <Badge className={getStatusColor(proposal.status)}>{proposal.status}</Badge>
                        </div>
                        <DialogTitle>{proposal.title}</DialogTitle>
                        <DialogDescription>
                          {proposal.type} • {proposal.category} • By {proposal.author}
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-6">
                        <div className="prose prose-sm max-w-none">
                          <div className="whitespace-pre-wrap text-sm">{proposal.fullDescription}</div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium">Voting Results</p>
                            <div className="space-y-1 mt-2">
                              <div className="flex justify-between text-xs">
                                <span className="text-primary">For: {(proposal.votesFor / 1000).toFixed(0)}K</span>
                                <span className="text-destructive">
                                  Against: {(proposal.votesAgainst / 1000).toFixed(0)}K
                                </span>
                              </div>
                              <Progress value={forPercentage} className="h-2" />
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Quorum</p>
                            <div className="space-y-1 mt-2">
                              <div className="flex justify-between text-xs">
                                <span>Progress: {quorumPercentage.toFixed(1)}%</span>
                                <span>Required: {(proposal.quorum / 1000).toFixed(0)}K</span>
                              </div>
                              <Progress value={Math.min(quorumPercentage, 100)} className="h-2" />
                            </div>
                          </div>
                        </div>

                        {proposal.status === "active" && isConnected && (
                          <div className="flex items-center justify-center space-x-4 pt-4 border-t">
                            {hasVoted ? (
                              <div className="text-center">
                                <p className="text-sm text-muted-foreground mb-2">You voted: {hasVoted}</p>
                                <Badge variant="secondary">Vote Recorded</Badge>
                              </div>
                            ) : (
                              <>
                                <Button
                                  onClick={() => handleVote(proposal.id, true)}
                                  disabled={isLoading}
                                  className="flex items-center space-x-2"
                                >
                                  <ThumbsUp className="h-4 w-4" />
                                  <span>Vote For</span>
                                </Button>
                                <Button
                                  onClick={() => handleVote(proposal.id, false)}
                                  disabled={isLoading}
                                  variant="outline"
                                  className="flex items-center space-x-2"
                                >
                                  <ThumbsDown className="h-4 w-4" />
                                  <span>Vote Against</span>
                                </Button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>

                  {proposal.status === "active" && isConnected && !hasVoted && (
                    <div className="flex items-center space-x-1">
                      <Button
                        size="sm"
                        onClick={() => handleVote(proposal.id, true)}
                        disabled={isLoading}
                        className="px-2"
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleVote(proposal.id, false)}
                        disabled={isLoading}
                        className="px-2"
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

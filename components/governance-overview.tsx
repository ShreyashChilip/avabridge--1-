"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Vote, Plus, Users, Clock, CheckCircle } from "lucide-react"
import { useGovernance } from "@/hooks/use-governance"

export function GovernanceOverview() {
  const { isConnected } = useAccount()
  const [isCreateProposalOpen, setIsCreateProposalOpen] = useState(false)
  const [proposalTitle, setProposalTitle] = useState("")
  const [proposalDescription, setProposalDescription] = useState("")
  const [proposalType, setProposalType] = useState("")
  const [proposalCategory, setProposalCategory] = useState("")

  const { createProposal, isLoading, votingPower, minimumProposalThreshold } = useGovernance()

  const handleCreateProposal = async () => {
    if (!proposalTitle || !proposalDescription || !proposalType || !proposalCategory) return

    await createProposal({
      title: proposalTitle,
      description: proposalDescription,
      type: proposalType,
      category: proposalCategory,
    })

    setProposalTitle("")
    setProposalDescription("")
    setProposalType("")
    setProposalCategory("")
    setIsCreateProposalOpen(false)
  }

  const proposalTypes = [
    { value: "parameter-change", label: "Parameter Change" },
    { value: "protocol-upgrade", label: "Protocol Upgrade" },
    { value: "treasury-allocation", label: "Treasury Allocation" },
    { value: "partnership", label: "Partnership Proposal" },
    { value: "feature-request", label: "Feature Request" },
  ]

  const categories = [
    { value: "technical", label: "Technical" },
    { value: "economic", label: "Economic" },
    { value: "governance", label: "Governance" },
    { value: "community", label: "Community" },
    { value: "security", label: "Security" },
  ]

  const activeProposals = [
    {
      id: "AVB-001",
      title: "Reduce Bridge Fees by 25%",
      description: "Proposal to reduce cross-chain bridge fees to increase adoption",
      status: "active",
      votesFor: 1247,
      votesAgainst: 234,
      totalVotes: 1481,
      endTime: "2 days",
      category: "Economic",
    },
    {
      id: "AVB-002",
      title: "Add Polygon Bridge Support",
      description: "Integrate Polygon network into the cross-chain bridge",
      status: "active",
      votesFor: 892,
      votesAgainst: 156,
      totalVotes: 1048,
      endTime: "5 days",
      category: "Technical",
    },
    {
      id: "AVB-003",
      title: "Increase Validator Rewards",
      description: "Proposal to increase staking rewards for validators by 2%",
      status: "pending",
      votesFor: 0,
      votesAgainst: 0,
      totalVotes: 0,
      endTime: "7 days",
      category: "Economic",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Vote className="h-5 w-5" />
              <span>Governance Overview</span>
            </CardTitle>
            <CardDescription>Participate in protocol governance and decision making</CardDescription>
          </div>
          <Dialog open={isCreateProposalOpen} onOpenChange={setIsCreateProposalOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2" disabled={!isConnected}>
                <Plus className="h-4 w-4" />
                <span>Create Proposal</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Proposal</DialogTitle>
                <DialogDescription>
                  Submit a proposal for community voting. Requires {minimumProposalThreshold} AVAX voting power.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="proposalType">Proposal Type</Label>
                    <Select value={proposalType} onValueChange={setProposalType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {proposalTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="proposalCategory">Category</Label>
                    <Select value={proposalCategory} onValueChange={setProposalCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="proposalTitle">Proposal Title</Label>
                  <Input
                    id="proposalTitle"
                    placeholder="Enter a clear, descriptive title"
                    value={proposalTitle}
                    onChange={(e) => setProposalTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="proposalDescription">Description</Label>
                  <Textarea
                    id="proposalDescription"
                    placeholder="Provide detailed information about your proposal, including rationale, implementation details, and expected outcomes..."
                    value={proposalDescription}
                    onChange={(e) => setProposalDescription(e.target.value)}
                    rows={6}
                  />
                </div>

                {Number.parseFloat(votingPower) < Number.parseFloat(minimumProposalThreshold) && (
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                    <p className="text-sm text-destructive">
                      You need at least {minimumProposalThreshold} AVAX voting power to create proposals. Current power:{" "}
                      {votingPower} AVAX
                    </p>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateProposalOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateProposal}
                    disabled={
                      !proposalTitle ||
                      !proposalDescription ||
                      !proposalType ||
                      !proposalCategory ||
                      Number.parseFloat(votingPower) < Number.parseFloat(minimumProposalThreshold) ||
                      isLoading
                    }
                  >
                    {isLoading ? "Creating..." : "Create Proposal"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active">Active Proposals</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="executed">Executed</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4 mt-6">
            {activeProposals
              .filter((proposal) => proposal.status === "active")
              .map((proposal, index) => (
                <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className="text-xs">
                        {proposal.id}
                      </Badge>
                      <Badge className="bg-primary text-primary-foreground text-xs">{proposal.category}</Badge>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{proposal.endTime} remaining</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">{proposal.title}</h3>
                    <p className="text-sm text-muted-foreground">{proposal.description}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Voting Progress</span>
                      <span>{proposal.totalVotes} votes</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-primary">For: {proposal.votesFor}</span>
                        <span className="text-destructive">Against: {proposal.votesAgainst}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{
                            width: `${(proposal.votesFor / (proposal.votesFor + proposal.votesAgainst)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{proposal.totalVotes} participants</span>
                      </div>
                    </div>
                    <Button size="sm" disabled={!isConnected}>
                      Vote
                    </Button>
                  </div>
                </div>
              ))}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4 mt-6">
            {activeProposals
              .filter((proposal) => proposal.status === "pending")
              .map((proposal, index) => (
                <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className="text-xs">
                        {proposal.id}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {proposal.category}
                      </Badge>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Pending
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">{proposal.title}</h3>
                    <p className="text-sm text-muted-foreground">{proposal.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">Voting starts in {proposal.endTime}</span>
                    <Button size="sm" variant="outline" disabled>
                      Not Started
                    </Button>
                  </div>
                </div>
              ))}
          </TabsContent>

          <TabsContent value="executed" className="space-y-4 mt-6">
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No executed proposals yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

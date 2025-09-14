import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle, Clock } from "lucide-react"

export function RoadmapSection() {
  const roadmapItems = [
    {
      quarter: "Q1 2024",
      status: "completed",
      title: "Foundation & Core Development",
      items: [
        "Smart contract architecture design",
        "Cross-chain messaging integration",
        "Security audit completion",
        "Testnet deployment",
      ],
    },
    {
      quarter: "Q2 2024",
      status: "completed",
      title: "Beta Launch & Community",
      items: [
        "Mainnet beta launch",
        "Community governance implementation",
        "Liquidity mining program",
        "Partnership integrations",
      ],
    },
    {
      quarter: "Q3 2024",
      status: "in-progress",
      title: "Advanced Features",
      items: [
        "Flash loan functionality",
        "Yield vault strategies",
        "Mobile app development",
        "Advanced analytics dashboard",
      ],
    },
    {
      quarter: "Q4 2024",
      status: "planned",
      title: "Ecosystem Expansion",
      items: [
        "Multi-subnet support expansion",
        "Institutional features",
        "Cross-chain NFT bridging",
        "Decentralized governance transition",
      ],
    },
    {
      quarter: "Q1 2025",
      status: "planned",
      title: "Global Scale",
      items: [
        "Layer 2 integrations",
        "Enterprise partnerships",
        "Regulatory compliance tools",
        "Global market expansion",
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-primary" />
      case "in-progress":
        return <Clock className="h-5 w-5 text-secondary" />
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-primary text-primary-foreground">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-secondary text-secondary-foreground">In Progress</Badge>
      default:
        return <Badge variant="outline">Planned</Badge>
    }
  }

  return (
    <section id="roadmap" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Development Roadmap
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Our journey to becoming the leading cross-chain DeFi infrastructure on Avalanche.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          <div className="space-y-8">
            {roadmapItems.map((item, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-2 top-6 hidden md:block">
                  <div className="flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-primary">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                </div>

                <Card className="md:ml-12">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(item.status)}
                        <CardTitle className="text-xl">{item.quarter}</CardTitle>
                      </div>
                      {getStatusBadge(item.status)}
                    </div>
                    <CardDescription className="text-lg font-semibold text-card-foreground">
                      {item.title}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {item.items.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Twitter } from "lucide-react"

export function TeamSection() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Co-Founder & CEO",
      bio: "Former Avalanche Labs engineer with 8+ years in blockchain infrastructure. Led development of subnet architecture.",
      image: "/professional-headshot-of-alex-chen--blockchain-eng.jpg",
      social: {
        twitter: "#",
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Sarah Rodriguez",
      role: "Co-Founder & CTO",
      bio: "Ex-Compound Finance core developer. Expert in DeFi protocols and cross-chain security implementations.",
      image: "/professional-headshot-of-sarah-rodriguez--defi-dev.jpg",
      social: {
        twitter: "#",
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Marcus Thompson",
      role: "Head of Product",
      bio: "Former product lead at Uniswap. Specialized in user experience design for complex DeFi applications.",
      image: "/professional-headshot-of-marcus-thompson--product-.jpg",
      social: {
        twitter: "#",
        linkedin: "#",
      },
    },
    {
      name: "Dr. Elena Vasquez",
      role: "Head of Research",
      bio: "PhD in Cryptography from MIT. Published researcher in cross-chain protocols and zero-knowledge proofs.",
      image: "/professional-headshot-of-dr-elena-vasquez--cryptog.jpg",
      social: {
        twitter: "#",
        linkedin: "#",
      },
    },
    {
      name: "James Park",
      role: "Lead Security Engineer",
      bio: "Former security auditor at Trail of Bits. Specialized in smart contract security and formal verification.",
      image: "/professional-headshot-of-james-park--security-engi.jpg",
      social: {
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Lisa Wang",
      role: "Head of Business Development",
      bio: "Former partnerships lead at Chainlink. Expert in ecosystem growth and strategic partnerships.",
      image: "/professional-headshot-of-lisa-wang--business-devel.jpg",
      social: {
        twitter: "#",
        linkedin: "#",
      },
    },
  ]

  const advisors = [
    {
      name: "Emin Gün Sirer",
      role: "Advisor",
      company: "Avalanche Labs",
      bio: "Founder of Avalanche Labs and Cornell professor. Pioneer in blockchain consensus mechanisms.",
    },
    {
      name: "Robert Leshner",
      role: "Advisor",
      company: "Compound Finance",
      bio: "Founder of Compound Finance. Leading expert in DeFi lending protocols and governance.",
    },
    {
      name: "Stani Kulechov",
      role: "Advisor",
      company: "Aave",
      bio: "Founder of Aave. Innovator in DeFi lending, flash loans, and liquidity protocols.",
    },
  ]

  return (
    <section id="team" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">Meet Our Team</h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Experienced builders from leading DeFi protocols and blockchain infrastructure companies.
          </p>
        </div>

        {/* Core Team */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground">{member.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {member.role}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  <div className="flex space-x-3">
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advisors */}
        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Strategic Advisors</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advisors.map((advisor, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <h4 className="text-lg font-semibold text-card-foreground">{advisor.name}</h4>
                  <Badge variant="outline" className="mt-2 mb-3">
                    {advisor.company}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{advisor.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

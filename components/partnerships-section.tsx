import { Card, CardContent } from "@/components/ui/card"

export function PartnershipsSection() {
  const partners = [
    {
      name: "Avalanche",
      logo: "/avalanche-logo-abstract.png",
      description: "Core blockchain infrastructure partner",
    },
    {
      name: "Chainlink",
      logo: "/chainlink-logo.jpg",
      description: "Oracle and data feed integration",
    },
    {
      name: "Aave",
      logo: "/aave-logo.jpg",
      description: "Lending protocol integration",
    },
    {
      name: "Curve Finance",
      logo: "/curve-finance-logo.jpg",
      description: "Stablecoin and liquidity pools",
    },
    {
      name: "Trader Joe",
      logo: "/trader-joe-dex-logo.jpg",
      description: "DEX and yield farming partner",
    },
    {
      name: "Benqi",
      logo: "/benqi-logo.jpg",
      description: "Liquid staking integration",
    },
    {
      name: "DeFi Kingdoms",
      logo: "/defi-kingdoms-logo.jpg",
      description: "Gaming subnet integration",
    },
    {
      name: "Swimmer Network",
      logo: "/swimmer-network-logo.jpg",
      description: "Cross-chain infrastructure",
    },
  ]

  const investors = [
    {
      name: "Avalanche Foundation",
      type: "Strategic Investment",
      logo: "/avalanche-foundation-logo.jpg",
    },
    {
      name: "Polychain Capital",
      type: "Lead Investor",
      logo: "/polychain-capital-logo.jpg",
    },
    {
      name: "Coinbase Ventures",
      type: "Strategic Investment",
      logo: "/coinbase-ventures-logo.jpg",
    },
    {
      name: "Multicoin Capital",
      type: "Series A",
      logo: "/placeholder.svg?height=60&width=150&text=Multicoin",
    },
    {
      name: "Jump Crypto",
      type: "Strategic Investment",
      logo: "/placeholder.svg?height=60&width=150&text=Jump",
    },
    {
      name: "Dragonfly Capital",
      type: "Series A",
      logo: "/placeholder.svg?height=60&width=150&text=Dragonfly",
    },
  ]

  return (
    <section id="partnerships" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Partners & Investors
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Backed by leading DeFi protocols and top-tier crypto investors.
          </p>
        </div>

        {/* Protocol Partners */}
        <div className="mb-20">
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">Protocol Partners</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="mx-auto h-12 w-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <h4 className="font-semibold text-card-foreground mb-2">{partner.name}</h4>
                  <p className="text-xs text-muted-foreground">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Investors */}
        <div>
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">Investors</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {investors.map((investor, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className="mb-3">
                    <img
                      src={investor.logo || "/placeholder.svg"}
                      alt={investor.name}
                      className="mx-auto h-8 w-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <h4 className="text-sm font-semibold text-card-foreground mb-1">{investor.name}</h4>
                  <p className="text-xs text-muted-foreground">{investor.type}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Interested in Partnering?</h3>
              <p className="text-muted-foreground mb-6">
                We're always looking for strategic partners to expand the AvaBridge ecosystem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:partnerships@avabridge.io"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Partnership Inquiries
                </a>
                <a
                  href="mailto:investors@avabridge.io"
                  className="inline-flex items-center justify-center rounded-md border border-border px-6 py-2 text-sm font-medium hover:bg-muted transition-colors"
                >
                  Investor Relations
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

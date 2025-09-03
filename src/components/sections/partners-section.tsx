import { Zap, ShieldCheck, BarChart, Gem, Layers, Landmark, Code, Leaf, Puzzle, BookOpen, Network, Handshake } from "lucide-react";

const partners = [
    { name: "Chainalysis", icon: ShieldCheck, description: "For KYT & AML Compliance", category: "Security & Compliance" },
    { name: "TradingView", icon: BarChart, description: "Advanced Charting Tools", category: "Technology" },
    { name: "Fireblocks", icon: Zap, description: "Institutional-Grade MPC Custody", category: "Security & Custody" },
    { name: "CertiK", icon: Puzzle, description: "Smart Contract Auditing", category: "Security & Compliance" },
    { name: "Apex Protocol", icon: Layers, description: "Deep Liquidity Provider", category: "DeFi & Liquidity" },
    { name: "Global Bank Inc.", icon: Landmark, description: "Fiat On-Ramp Partner", category: "Finance" },
    { name: "Pyth Network", icon: Network, description: "Real-Time Market Data Oracle", category: "Technology" },
    { name: "University Blockchain Initiative", icon: BookOpen, description: "Fostering Innovation & Research", category: "Ecosystem" },
    { name: "ConsenSys", icon: Code, description: "Ethereum Software Solutions", category: "Technology" },
    { name: "The DeFi Alliance", icon: Handshake, description: "Accelerator & Network", category: "Ecosystem" },
    { name: "Green Crypto Initiative", icon: Leaf, description: "Promoting Sustainable Practices", category: "Ecosystem" },
    { name: "Solidus Labs", icon: ShieldCheck, description: "Market Surveillance Partner", category: "Security & Compliance" },
]

const PartnersSection = () => {
    return (
        <section id="partners" className="bg-card">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Trusted Partners</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        We collaborate with industry leaders to enhance security, liquidity, and functionality across the OrangeX ecosystem. Our partners are integral to our mission of providing a world-class, safe, and robust trading experience. Together, we are building a stronger, more reliable digital asset economy.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
                    {partners.map((partner, index) => (
                        <div key={index} className="flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-background transition-colors">
                            <div className="p-4 bg-secondary rounded-full">
                                <partner.icon className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold">{partner.name}</h3>
                            <p className="text-sm text-muted-foreground">{partner.description}</p>
                            <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">{partner.category}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;

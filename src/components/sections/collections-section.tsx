import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const collections = [
    {
        title: "DeFi Innovators",
        description: "Explore leading tokens in the decentralized finance space, from lending protocols and DEXs to yield farming aggregators.",
    },
    {
        title: "Layer 2 Scaling",
        description: "Invest in the future of Ethereum scalability. A collection of rollups and sidechains like Arbitrum, Optimism, and Polygon.",
    },
    {
        title: "Gaming & Metaverse",
        description: "Dive into the world of virtual reality, play-to-earn economies, and digital ownership with top gaming and metaverse tokens.",
    },
    {
        title: "AI & Big Data",
        description: "Discover tokens powering the future of AI, from decentralized compute marketplaces to machine learning and data oracles.",
    },
    {
        title: "Layer 1 Contenders",
        description: "Analyze the foundational blockchains competing for scalability, security, and developer adoption beyond Ethereum.",
    },
    {
        title: "Real World Assets (RWAs)",
        description: "The intersection of traditional finance and blockchain, tokenizing assets like real estate, carbon credits, and private equity.",
    },
     {
        title: "DePIN",
        description: "Decentralized Physical Infrastructure Networks. Explore tokens that incentivize the deployment of real-world hardware.",
    },
    {
        title: "Memecoin Universe",
        description: "A collection of the most popular and culturally significant memecoins. High risk, high reward, and high entertainment value.",
    },
    {
        title: "Privacy Coins",
        description: "Explore cryptocurrencies that offer enhanced anonymity and privacy features for transactions, like Monero and Zcash.",
    },
    {
        title: "Yield-Bearing Assets",
        description: "A curated list of tokens that provide passive income opportunities through staking, lending, or liquidity provision.",
    },
    {
        title: "SocialFi Tokens",
        description: "Discover the tokens powering the next generation of decentralized social media platforms and creator economies.",
    },
    {
        title: "Eco-Friendly Crypto",
        description: "Invest in cryptocurrencies that utilize energy-efficient consensus mechanisms like Proof-of-Stake, promoting sustainability.",
    },
];

const CollectionsSection = () => {
    return (
        <section id="collections" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Explore Asset Collections
                    </h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        Discover curated collections of crypto assets, grouped by industry, technology, and innovation. Our thematic collections help you navigate the market and find opportunities aligned with your interests and risk appetite. Simplify your investment strategy with our expertly compiled portfolios.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {collections.map((collection, index) => (
                        <Card key={index} className="overflow-hidden group flex flex-col transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:rotate-y-3 hover:shadow-2xl hover:shadow-primary/30" style={{ perspective: '1200px' }}>
                           <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-3">
                                <CardContent className="p-6 flex-grow flex flex-col">
                                    <CardTitle className="mb-2">{collection.title}</CardTitle>
                                    <CardDescription className="mb-4 flex-grow">{collection.description}</CardDescription>
                                    <Button variant="outline" className="w-full mt-auto">Explore Collection</Button>
                                </CardContent>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CollectionsSection;

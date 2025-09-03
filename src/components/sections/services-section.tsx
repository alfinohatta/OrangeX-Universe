import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Copy, ShieldCheck, Lock, Award, Zap, Bot, University, Gem, PiggyBank, BarChartHorizontal, Store, HandHeart, Briefcase } from 'lucide-react';

const services = [
  {
    icon: AreaChart,
    title: 'Spot & Derivatives Trading',
    description: 'Access 350+ crypto assets with deep liquidity. Trade perpetual futures with up to 125x leverage and advanced order types.',
  },
  {
    icon: Copy,
    title: 'Copy Trading Services',
    description: 'Automatically copy the strategies of top-performing traders. Ideal for beginners and seasoned investors looking to diversify.',
  },
  {
    icon: ShieldCheck,
    title: 'Proof-of-Reserves (PoR)',
    description: 'We provide verifiable proof via Merkle trees that we hold user funds 1:1, ensuring full transparency and trust in our custody.',
  },
  {
    icon: Lock,
    title: 'Multi-Sig Cold Wallets',
    description: 'Over 95% of user assets are stored in secure, offline multi-signature wallets, protected from online threats and hacks.',
  },
  {
    icon: Bot,
    title: 'Trading Bot & API Access',
    description: 'Utilize our low-latency, high-performance API to deploy your own trading bots and custom strategies with ease.',
  },
  {
    icon: Zap,
    title: 'OrangeX Launchpad',
    description: 'Gain early access to promising new blockchain projects before they hit the market. Participate in IEOs vetted by our expert team.',
  },
  {
    icon: Award,
    title: '$1,000 BTC Insurance',
    description: 'Eligible users are covered by our insurance fund, offering an extra layer of protection for your assets against unforeseen platform events.',
  },
  {
    icon: University,
    title: 'Crypto Academy',
    description: 'Learn about blockchain and trading with our free educational resources, from beginner guides to advanced market analysis.',
  },
  {
    icon: PiggyBank,
    title: 'Staking & Earn',
    description: 'Put your crypto to work. Earn competitive yields on your assets through flexible and locked staking products.',
  },
  {
    icon: Store,
    title: 'NFT Marketplace',
    description: 'Discover, collect, and trade unique non-fungible tokens from a wide range of curated collections and artists.',
  },
  {
    icon: BarChartHorizontal,
    title: 'Advanced Analytics',
    description: 'Access institutional-grade market data, on-chain analysis, and portfolio tracking tools to refine your strategy.',
  },
  {
    icon: Gem,
    title: 'Institutional Services',
    description: 'A dedicated suite of services for institutions, including OTC desk, asset management, and prime brokerage.',
  },
  {
    icon: HandHeart,
    title: 'Charity Donations',
    description: 'Support global causes by donating crypto to our vetted charity partners directly through the OrangeX platform.',
  },
  {
    icon: Briefcase,
    title: 'Wealth Management',
    description: 'Bespoke crypto wealth management services for high-net-worth individuals, including personalized strategies and reporting.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            A Universe of Trading Services
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            From advanced trading options and early project access to industry-leading security and educational resources, our platform is built to empower every step of your crypto journey. We provide all the tools you need to succeed in the digital asset market.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:rotate-y-3 hover:shadow-2xl hover:shadow-primary/30" style={{ perspective: '1200px' }}>
                <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-3">
                    <CardHeader className="flex flex-row items-center gap-4 pb-4">
                        <div className="bg-secondary p-3 rounded-full">
                        <service.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

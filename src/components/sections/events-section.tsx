import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Users, Mic, Code, Award, FileText, BrainCircuit, Landmark, Shield, Network } from 'lucide-react';

const events = [
    {
        title: "AMA with CEO: 2025 Vision",
        date: "December 15, 2024",
        type: "Online Webinar",
        description: "Our CEO unveils the 2025 roadmap, discusses market trends, and answers your questions live.",
        icon: Mic,
    },
    {
        title: "DeFi Deep Dive: Layer 2s",
        date: "January 5, 2025",
        type: "Technical Workshop",
        description: "A hands-on coding workshop for developers focusing on ZK-Rollups and Optimistic Rollups.",
        icon: Code,
    },
    {
        title: "Community Meetup: London",
        date: "February 20, 2025",
        type: "In-Person Event",
        description: "Join us for networking, talks from industry leaders, and exclusive swag in the heart of London.",
        icon: Users,
    },
    {
        title: "Trading Competition: Futures Frenzy",
        date: "March 1-15, 2025",
        type: "Online Competition",
        description: "Compete for a $100,000 USDT prize pool in our flagship annual futures trading competition.",
        icon: Award,
    },
    {
        title: "Web3 Security Summit",
        date: "April 10, 2025",
        type: "Virtual Conference",
        description: "Learn from top experts about smart contract auditing, wallet security, and protecting your digital assets.",
        icon: Shield,
    },
    {
        title: "Global Hackathon: Build on OrangeX",
        date: "April 20-22, 2025",
        type: "Online Hackathon",
        description: "Build the next great crypto dApp using the OrangeX API. Compete for major prizes and ecosystem grants.",
        icon: BrainCircuit,
    },
    {
        title: "Q1 Market Research Report",
        date: "May 5, 2025",
        type: "Report Release",
        description: "Our research team releases their comprehensive report on Q1 trends, analysis, and future outlook.",
        icon: FileText,
    },
    {
        title: "Institutional Insights: Digital Assets",
        date: "May 18, 2025",
        type: "Invite-Only",
        description: "An exclusive webinar for our institutional clients covering market structure, custody, and alpha generation.",
        icon: Landmark,
    },
    {
        title: "NFT Marketplace Launch Party",
        date: "June 1, 2025",
        type: "Virtual Event",
        description: "Celebrate the launch of our new NFT marketplace with exclusive artist drops, giveaways, and more.",
        icon: Users,
    },
    {
        title: "Cross-Chain Interoperability Panel",
        date: "June 15, 2025",
        type: "Online Panel",
        description: "A discussion with leading experts on the future of cross-chain technology and interoperability.",
        icon: Network,
    },
    {
        title: "OrangeX Anniversary Gala",
        date: "July 20, 2025",
        type: "In-Person Event",
        description: "Celebrate another year of innovation and growth with the OrangeX team and community in Dubai.",
        icon: Award,
    },
    {
        title: "Advanced API Trading Workshop",
        date: "August 5, 2025",
        type: "Technical Workshop",
        description: "A deep dive into our advanced API features for algorithmic and high-frequency traders.",
        icon: Code,
    }
]

const EventsSection = () => {
    return (
        <section id="events" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Upcoming Events</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        Stay connected with the OrangeX community. Join our webinars, workshops, trading competitions, and meetups to learn, network, and grow. There's always something happening in the OrangeX Universe.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {events.map((event, index) => (
                        <Card key={index} className="flex flex-col group transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:rotate-y-3 hover:shadow-2xl hover:shadow-primary/30" style={{ perspective: '1200px' }}>
                           <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-3 h-full flex flex-col">
                                <CardHeader>
                                    <div className="flex items-center space-x-4">
                                        <div className="p-3 bg-secondary rounded-md">
                                            <event.icon className="w-6 h-6 text-primary"/>
                                        </div>
                                        <div>
                                            <CardTitle>{event.title}</CardTitle>
                                            <CardDescription>{event.type}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-muted-foreground">{event.description}</p>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center mt-auto pt-4">
                                    <span className="text-sm font-medium text-muted-foreground">{event.date}</span>
                                    <Button variant={event.type.includes('Invite') || event.type.includes('Release') ? 'secondary' : 'outline'}>
                                        {event.type.includes('Competition') || event.type.includes('Hackathon') ? 'Compete Now' : event.type.includes('Invite') ? 'Details' : event.type.includes('Release') ? 'Read Report' : 'Register Now'}
                                    </Button>
                                </CardFooter>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default EventsSection

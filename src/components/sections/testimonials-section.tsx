import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex Johnson",
        title: "Pro Trader, UK",
        quote: "OrangeX has the best liquidity and lowest fees I've seen. The platform is incredibly fast, reliable, and the copy trading feature is a game-changer for diversifying my strategy without extra work."
    },
    {
        name: "Samantha Lee",
        title: "Crypto Newcomer, USA",
        quote: "As someone new to crypto, I was intimidated. OrangeX made it so easy and secure. Their educational resources in the Academy are fantastic, and customer support is top-notch and always helpful!"
    },
    {
        name: "Michael Chen",
        title: "Institutional Investor, Singapore",
        quote: "The regulatory compliance and institutional-grade security at OrangeX give us the confidence we need to manage our clients' portfolios. Their dedicated account manager is a huge asset to our operations."
    },
    {
        name: "Fatima Al-Sayed",
        title: "DeFi Developer, UAE",
        quote: "The OrangeX API is robust, well-documented, and provides all the low-latency endpoints I need for my trading algorithms. It's a significant advantage for high-frequency strategies."
    },
    {
        name: "Carlos Rodriguez",
        title: "Small Business Owner, Mexico",
        quote: "Using OrangeX to convert crypto payments for my e-commerce business has been seamless. The fees are low, settlement is fast, and the process is much more efficient than traditional banking."
    },
    {
        name: "Aya Tanaka",
        title: "Student & Trader, Japan",
        quote: "I love the community events and trading competitions. It's a great way to learn and engage with other traders from around the world. The mobile app is also incredibly well-designed and so easy to use."
    },
    {
        name: "Ben Carter",
        title: "NFT Collector, Australia",
        quote: "The OrangeX NFT Marketplace is clean, fast, and has some of the most interesting curated collections I've seen. Minting and trading is a breeze, and the fees are very reasonable compared to other platforms."
    },
    {
        name: "Isabella Rossi",
        title: "Financial Advisor, Italy",
        quote: "The Proof-of-Reserves gives my clients and me peace of mind. In an industry where trust is everything, OrangeX's commitment to transparency is commendable and sets a high standard for others."
    },
    {
        name: "David Schwartz",
        title: "Tech Entrepreneur, USA",
        quote: "The launchpad feature on OrangeX is phenomenal. It has given me access to groundbreaking projects at an early stage. It's an invaluable tool for any serious investor in the crypto space."
    },
    {
        name: "Maria Garcia",
        title: "Freelancer, Spain",
        quote: "The flexibility of the Earn products on OrangeX has allowed me to generate a steady passive income on my crypto holdings. It's simple, secure, and the returns are very competitive."
    }
]

const TestimonialsSection = () => {
    return (
        <section id="testimonials" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">From Our Users</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        Hear what traders, investors, and developers from around the globe are saying about their experience in the OrangeX Universe. Real stories from our valued community members who are shaping the future of finance with us.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="flex flex-col justify-between group transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:rotate-y-3 hover:shadow-2xl hover:shadow-primary/30" style={{ perspective: '1200px' }}>
                           <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-3 h-full flex flex-col">
                                <CardContent className="p-6 h-full flex flex-col">
                                    <div className="flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                                        ))}
                                    </div>
                                    <blockquote className="text-muted-foreground text-base mb-4 italic flex-grow">"{testimonial.quote}"</blockquote>
                                    <div className="flex items-center space-x-4 pt-4 border-t mt-auto">
                                        <Avatar>
                                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold">{testimonial.name}</p>
                                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;

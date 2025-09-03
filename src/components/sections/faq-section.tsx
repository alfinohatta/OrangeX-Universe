import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
const faqs = [
    {
        question: "Is OrangeX a regulated and licensed platform?",
        answer: "Yes, OrangeX is registered in Seychelles and the Czech Republic, and holds an MSB license in the U.S. We are actively pursuing further licensing in Canada, Lithuania, and Estonia to ensure broad regulatory compliance. Our commitment to regulation is central to our mission of building trust in the digital asset ecosystem."
    },
    {
        question: "How are my assets secured on OrangeX?",
        answer: "We employ a multi-layered security strategy. Over 95% of assets are stored in multi-signature cold wallets, which are geographically distributed and require multiple approvals for access. Our platform security includes DDoS protection, regular penetration testing, and a dedicated 24/7 security team. Additionally, our $1,000 BTC insurance for eligible users provides an extra layer of protection."
    },
    {
        question: "What are the trading fees on OrangeX?",
        answer: "OrangeX is proud to offer some of the lowest fees in the industry. Our standard spot trading fee is 0.1% for both maker and taker. We offer significant discounts based on 30-day trading volume and holding of our native token. Please visit our Pricing section for a detailed breakdown of the fee tiers for Spot, Futures, and API trading."
    },
    {
        question: "What is copy trading and who is it for?",
        answer: "Copy trading allows you to automatically replicate the trades of experienced and successful traders on our platform. It's a great way for beginners to learn from experts and participate in the market without needing to perform their own analysis. For experienced traders, it's an opportunity to share strategies and earn a portion of the profits from their followers."
    },
    {
        question: "Can I use a trading bot or connect via API?",
        answer: "Yes, we provide a robust, low-latency, and well-documented API for traders who wish to connect their own trading bots or third-party services. Our API provides access to real-time market data, trading, and account management. You can generate and manage your API keys securely in your account settings."
    },
    {
        question: "What is Proof of Reserves (PoR) and why is it important?",
        answer: "Proof of Reserves (PoR) is an auditing procedure to ensure a custodian holds enough reserves to back all customer deposits. We use Merkle Tree-based verification, allowing any user to independently verify their funds are held 1:1. This transparency is crucial for building trust and ensuring your assets are always safe."
    },
    {
        question: "How do I deposit fiat currency (like USD or EUR)?",
        answer: "We support deposits and withdrawals in multiple fiat currencies through our licensed payment partners. You can typically deposit via bank transfer (ACH, SEPA, Swift) or credit/debit card. Please check the 'Deposit' section in your account for available methods in your region."
    },
    {
        question: "Does OrangeX have a mobile app?",
        answer: "Yes, we have a full-featured mobile app for both iOS and Android devices. You can trade, manage your portfolio, use copy trading, and access all our services on the go. The app is designed for performance and security, with features like biometric login."
    },
    {
        question: "What is the OrangeX Launchpad?",
        answer: "The OrangeX Launchpad is our platform for Initial Exchange Offerings (IEOs). It gives our users early access to invest in promising new crypto projects that have been thoroughly vetted by our team of experts. It's a great way to discover the next big thing in crypto."
    },
    {
        question: "How does the $1,000 BTC insurance work?",
        answer: "Our $1,000 BTC insurance is an extra layer of protection for our users. In the unlikely event of a security breach that results in the loss of user funds, eligible users are covered up to $1,000 in BTC. This demonstrates our commitment to the security of your assets."
    }
]

const FaqSection = () => {
    return (
        <section id="faq" className="bg-card">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Frequently Asked Questions</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        Find answers to common questions about our platform, security, fees, and services. If you can't find your answer here, our 24/7 support team is always ready to help.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="text-left text-lg">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}

export default FaqSection

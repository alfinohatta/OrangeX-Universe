import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star, Zap } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "0.10%",
    priceSuffix: "Maker / Taker Fee",
    description: "For new users and casual traders starting their crypto journey.",
    features: [
      "Access to all 350+ spot markets", 
      "24/7 Email & Chat support", 
      "Up to $50k monthly trading volume",
      "$1,000 BTC Insurance Coverage",
      "Basic copy trading (up to 3 leaders)",
      "Standard API rate limits (10 req/sec)",
      "Access to Crypto Academy resources",
      "Mobile App Access (iOS & Android)",
    ],
  },
  {
    name: "Pro Trader",
    price: "0.05%",
    priceSuffix: "Maker / Taker Fee",
    description: "For active, experienced traders who demand higher performance.",
    features: [
      "Lower fees (as low as 0.02%)",
      "Priority support (<1hr response time)", 
      "Full API access with increased limits (50 req/sec)",
      "Up to $5M monthly trading volume",
      "Advanced copy trading (unlimited leaders)",
      "Exclusive Trading Competitions",
      "Guaranteed allocation in Launchpad projects",
      "Advanced charting tools & analytics",
      "Early access to new features",
    ],
    isPopular: true,
  },
  {
    name: "Institutional",
    price: "Custom",
    priceSuffix: "Bespoke Solutions",
    description: "For institutions, hedge funds, and high-frequency traders.",
    features: [
      "Dedicated account manager & support line", 
      "Tailored fee structures & rebates", 
      "Co-location & low-latency services", 
      "24/7 OTC trading desk access",
      "Sub-account management dashboard",
      "Custom API & FIX connectivity solutions",
      "Comprehensive monthly performance reporting",
      "Early access to beta features",
      "White-glove onboarding and training",
    ],
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Transparent & Competitive Pricing
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            Choose the plan that fits your trading style. No hidden fees, no complex structures—just straightforward, low-cost trading. Enjoy volume-based discounts and additional perks as you grow with us. We believe in rewarding our most active and loyal users.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col h-full group transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/30 ${tier.isPopular ? "border-primary border-2 shadow-lg shadow-primary/20" : ""}`} style={{ perspective: '1200px' }}>
              <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-2 h-full flex flex-col">
                <CardHeader className="text-center">
                  {tier.isPopular && 
                    <div className="inline-flex items-center justify-center text-primary font-semibold mb-2 bg-primary/10 px-3 py-1 rounded-full mx-auto">
                      <Star className="w-4 h-4 mr-2"/>
                      Most Popular
                    </div>
                  }
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <div className="my-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <p className="text-sm text-muted-foreground">{tier.priceSuffix}</p>
                  </div>
                  <CardDescription className="min-h-[40px]">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" size="lg" variant={tier.isPopular ? "default" : "outline"}>
                      <Zap className="mr-2"/>
                      {tier.name === 'Institutional' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

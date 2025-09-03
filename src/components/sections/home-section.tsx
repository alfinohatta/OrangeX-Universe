import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import ThreeScene from '@/components/three/scene';

const HomeSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
          <ThreeScene />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-1 gap-12 items-center min-h-[calc(100vh-56px)]">
        <div className="space-y-6 text-center z-10">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Trade the Future in the <span className="text-primary">OrangeX</span> Universe
          </h1>
          <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
            Experience the next generation of crypto trading. A secure, high-performance platform with deep liquidity, low fees, and a universe of possibilities waiting to be explored and conquered. Your journey to financial freedom starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="#contact">
                Start Trading Now
                <ArrowRight className="ml-2"/>
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#services">
                Explore Features
              </Link>
            </Button>
          </div>
           <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground pt-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span>US MSB Licensed & Global Compliance</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span>Industry-Leading Low Fees</span>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;

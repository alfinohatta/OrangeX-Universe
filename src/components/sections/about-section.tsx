import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Milestone, Target, Handshake, Shield, Star, Diamond, Users, BrainCircuit } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                About OrangeX Universe
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                OrangeX is a pioneering global crypto trading platform, committed to providing secure, efficient, and user-friendly services. Our platform is engineered for high performance, deep liquidity, and low fees to empower your trading journey from your first purchase to your millionth trade.
              </p>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Founded in 2021 by a team of visionary technologists and finance experts, we have grown from a promising startup into a global force in the digital asset space. We believe in the power of decentralization to create a more equitable and accessible financial future for everyone. Our journey is fueled by a passion for innovation and a relentless pursuit of excellence.
              </p>
            </div>
            
            <div className="space-y-4">
                <h3 className="text-2xl font-bold">Our Core Values</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start space-x-3">
                        <Star className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">Innovation First</h4>
                            <p className="text-sm text-muted-foreground">Constantly pushing the boundaries of what's possible in the digital asset space.</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-3">
                        <Shield className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">Unyielding Security</h4>
                            <p className="text-sm text-muted-foreground">Protecting user assets and data with uncompromising, multi-layered security protocols.</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-3">
                        <Handshake className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">User-Centric</h4>
                            <p className="text-sm text-muted-foreground">Designing intuitive experiences that empower both novice and expert users.</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-3">
                        <Diamond className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">Absolute Integrity</h4>
                            <p className="text-sm text-muted-foreground">Operating with transparency and fairness to build enduring trust with our community.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">Community Driven</h4>
                            <p className="text-sm text-muted-foreground">Fostering a collaborative ecosystem where users are heard, valued, and empowered.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <BrainCircuit className="h-6 w-6 text-primary mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold">Intelligent Systems</h4>
                            <p className="text-sm text-muted-foreground">Leveraging data and AI to build smarter, more efficient financial tools for everyone.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <div className="flex items-start">
                <Target className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-muted-foreground">
                    Our vision is to democratize finance by making cryptocurrency and digital assets accessible to all. We are building a comprehensive ecosystem that not only facilitates trading but also fosters education, innovation, and community, empowering individuals to achieve financial sovereignty in the digital age. We aim to be the bridge between traditional finance and the decentralized future, making digital asset management as common as online banking.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <Card className="bg-background">
            <CardHeader>
              <CardTitle>Regulatory Compliance & Licensing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                We are relentlessly committed to the highest standards of regulatory compliance to protect our users and ensure a safe, stable trading environment. Our robust framework is designed to build trust and confidently navigate the evolving digital asset landscape.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>U.S. MSB License:</strong> Fully licensed as a Money Services Business in the United States, adhering to strict FinCEN regulations against financial crime.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>European Expansion:</strong> Strategically registered in the Czech Republic and pursuing VASP registration in Lithuania and Estonia to fully serve our European users under MiCA.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>Canadian Operations:</strong> In the final stages of obtaining an MSB license in Canada, further expanding our regulated North American presence.
                  </span>
                </li>
                 <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>Global Headquarters:</strong> Officially registered in Seychelles, providing a strategic hub that allows us to serve a diverse, worldwide customer base efficiently.
                  </span>
                </li>
                 <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>Proactive Compliance:</strong> We continuously monitor global regulatory trends and engage with policymakers to advocate for sensible digital asset legislation.
                  </span>
                </li>
                 <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>Regular Audits:</strong> Undergo regular third-party security and financial audits to ensure operational integrity and user fund safety.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>
                    <strong>AML/KYC Framework:</strong> Implementing a state-of-the-art Anti-Money Laundering and Know Your Customer framework to prevent illicit activities.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

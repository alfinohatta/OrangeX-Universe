import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Code, Rocket, PenTool, ShieldQuestion, MessageSquare, Palette, Handshake, BarChartHorizontal, Search, Settings, Megaphone } from 'lucide-react';

const jobOpenings = [
    { title: 'Senior Blockchain Engineer (Rust)', location: 'Remote', department: 'Engineering', icon: Code },
    { title: 'Product Marketing Manager, DeFi', location: 'Global', department: 'Marketing', icon: Rocket },
    { title: 'International Compliance Officer', location: 'Prague, CZ', department: 'Legal', icon: Briefcase },
    { title: 'Crypto Content Strategist', location: 'Remote', department: 'Marketing', icon: PenTool },
    { title: 'Threat Intelligence Analyst', location: 'Global', department: 'Security', icon: ShieldQuestion },
    { title: 'Senior Site Reliability Engineer (SRE)', location: 'Remote', department: 'Engineering', icon: Settings },
    { title: 'Community Manager (APAC)', location: 'Singapore', department: 'Community', icon: MessageSquare },
    { title: 'Lead Product Designer, Mobile', location: 'Remote', department: 'Design', icon: Palette },
    { title: 'Business Development Manager', location: 'London, UK', department: 'Partnerships', icon: Handshake },
    { title: 'Data Scientist, Market Analysis', location: 'Remote', department: 'Data', icon: BarChartHorizontal },
    { title: 'Head of VIP & Institutional Sales', location: 'Global', department: 'Sales', icon: Briefcase },
    { title: 'Talent Acquisition Partner (Technical)', location: 'Remote', department: 'HR', icon: Search },
    { title: 'DevOps Engineer', location: 'Remote', department: 'Engineering', icon: Code },
    { title: 'Social Media Manager', location: 'Global', department: 'Marketing', icon: Megaphone },
    { title: 'Quantitative Researcher', location: 'Remote', department: 'Data', icon: BarChartHorizontal },
    { title: 'Customer Support Lead', location: 'Global', department: 'Support', icon: MessageSquare },
]

const CareersSection = () => {
  return (
    <section id="careers" className="bg-card">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Universe</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                We are building the future of finance and looking for passionate, innovative minds to join our rapidly growing global team. At OrangeX, you'll work on cutting-edge technology, solve complex challenges in a collaborative environment, and help shape the crypto world with us. We value diversity, creativity, and a drive to make a difference.
            </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {jobOpenings.map((job) => (
                <Card key={job.title} className="text-left group transform-style-preserve-3d transition-transform duration-500 hover:-translate-y-2 hover:rotate-y-3 hover:shadow-2xl hover:shadow-primary/30" style={{ perspective: '1200px' }}>
                    <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:rotate-y-3">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                    <CardTitle>{job.title}</CardTitle>
                                    <CardDescription>{job.location} &middot; {job.department}</CardDescription>
                                </div>
                                <div className="p-3 bg-secondary rounded-md">
                                    <job.icon className="h-6 w-6 text-primary"/>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end">
                            <Button variant="link" className="p-0">View Details &rarr;</Button>
                        </CardContent>
                    </div>
                </Card>
            ))}
        </div>
        <div className='text-center'>
            <p className='text-muted-foreground mb-4'>Don't see your perfect role? We're always looking for exceptional talent. <br /> Submit your resume to our general application pool and let's see how we can build the future together.</p>
            <Button size="lg">Explore All Openings</Button>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, LifeBuoy, Send, Twitter, Linkedin, MessageCircle, Newspaper, Building } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get in Touch</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                Have questions, partnership proposals, or need support? Our global team is here to help you 24/7. Reach out to us through any of the channels below, or fill out the form and we'll get back to you promptly. We are committed to providing you with the best support experience.
            </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            <form className="space-y-6 bg-card p-8 rounded-lg border">
                 <h3 className="text-2xl font-bold mb-4">Send us a Message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Enter your name" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="What is your message about?" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea id="message" placeholder="Please provide as much detail as possible..." className="min-h-[150px]" />
                </div>
                <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2" />
                    Send Secure Message
                </Button>
            </form>
            <div className="space-y-8 pt-8">
                <div className="flex items-start space-x-4">
                    <div className="p-3 bg-secondary rounded-full">
                        <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Email Support</h3>
                        <p className="text-muted-foreground">For general inquiries and support tickets. We aim to respond within 12 hours.</p>
                        <a href="mailto:support@orangex.com" className="text-primary hover:underline">support@orangex.com</a>
                    </div>
                </div>
                 <div className="flex items-start space-x-4">
                    <div className="p-3 bg-secondary rounded-full">
                        <Building className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Partnerships</h3>
                        <p className="text-muted-foreground">For business development and partnership inquiries.</p>
                        <a href="mailto:partners@orangex.com" className="text-primary hover:underline">partners@orangex.com</a>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="p-3 bg-secondary rounded-full">
                        <Newspaper className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Press Inquiries</h3>
                        <p className="text-muted-foreground">For media, news, and other press-related inquiries.</p>
                        <a href="mailto:press@orangex.com" className="text-primary hover:underline">press@orangex.com</a>
                    </div>
                </div>
                 <div className="flex items-start space-x-4">
                    <div className="p-3 bg-secondary rounded-full">
                        <LifeBuoy className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Help Center</h3>
                        <p className="text-muted-foreground">Find instant answers to common questions in our comprehensive knowledge base.</p>
                        <a href="#" className="text-primary hover:underline">Visit Help Center &rarr;</a>
                    </div>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                    <h3 className="text-lg font-semibold">Follow us on social:</h3>
                    <div className='flex gap-2'>
                        <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary/20 transition-colors"><Twitter className="h-5 w-5 text-primary" /></a>
                        <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary/20 transition-colors"><Linkedin className="h-5 w-5 text-primary" /></a>
                        <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary/20 transition-colors"><MessageCircle className="h-5 w-5 text-primary" /></a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

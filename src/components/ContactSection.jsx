import { Button } from '@/components/ui/button';
import { Mail, MapPin, Send } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="section-title font-mono">
            <span className="text-primary">//</span> Get In Touch
          </h2>
          <p className="section-subtitle mx-auto mt-4 mb-8">
            I'm currently looking for internship opportunities! Whether you have a question 
            or just want to say hi, my inbox is always open.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail size={18} className="text-primary" />
              <span className="font-mono text-sm">rajat.3dub3y@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span className="font-mono text-sm">Haldia,WestBangal</span>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 glow-box animate-pulse-glow"
            asChild
          >
            <a href="mailto:alex@example.com">
              <Send size={18} className="mr-2" />
              Say Hello
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
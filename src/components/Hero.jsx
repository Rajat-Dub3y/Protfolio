import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse delay-500" />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono text-primary mb-4 animate-fade-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            Hi, my name is
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            Rajat <span className="text-gradient">Dubey</span>
          </h1>
          
          <h2 className="text-2xl md:text-4xl font-mono text-muted-foreground mb-6 animate-fade-up opacity-0" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
            I build things for the web.
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            A Computer Science student passionate about creating beautiful, functional web experiences. 
            Currently exploring the intersection of design and development.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mb-10 animate-fade-up opacity-0" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
            <a
              href="https://github.com/Rajat-Dub3y"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-secondary/50 text-muted-foreground
                         transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/10"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/rajat-dubey-1260052b4/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-secondary/50 text-muted-foreground
                         transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/10"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:rajat.dub3y@gmail.com"
              className="p-3 rounded-full border border-border bg-secondary/50 text-muted-foreground
                         transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/10"
            >
              <Mail size={20} />
            </a>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
            <Button 
              size="lg" 
              className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 glow-box"
              asChild
            >
              <a href="#projects">View My Work</a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="font-mono border-border hover:border-primary hover:text-primary"
              asChild
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
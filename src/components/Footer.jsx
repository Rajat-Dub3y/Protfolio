import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Rajat Dubey. All rights reserved.
          </p>
          <p className="font-mono text-sm text-muted-foreground flex items-center gap-1">
            Built with <Heart size={14} className="text-primary" /> using Nextjs & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

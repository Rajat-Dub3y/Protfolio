import { Code, Palette, Lightbulb } from 'lucide-react';

const highlights = [
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code that follows best practices.',
  },
  {
    icon: Palette,
    title: 'UI/UX Focus',
    description: 'Creating intuitive interfaces with attention to visual detail.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Approaching challenges with creativity and analytical thinking.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title font-mono">
            <span className="text-primary">//</span> About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 mt-12">
            <div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm a third-year Computer Science student at Haldia Institute of Technology with a passion for 
                web development. My journey started with building simple HTML pages and has evolved 
                into creating full-stack applications.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or gaming with friends. I believe in continuous learning 
                and pushing the boundaries of what's possible on the web.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Currently seeking internship opportunities where I can contribute to meaningful 
                projects while growing as a developer.
              </p>
            </div>
            
            <div className="space-y-6">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="project-card flex items-start gap-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
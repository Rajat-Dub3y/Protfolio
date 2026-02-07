import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: 'TaskFlow',
    description: 'A modern task management app with drag-and-drop functionality, real-time collaboration, and smart reminders.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    title: 'DevBlog',
    description: 'A full-stack blogging platform for developers with markdown support and syntax highlighting.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'MDX'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    title: 'CryptoTracker',
    description: 'Real-time cryptocurrency price tracker with portfolio management and price alerts.',
    tech: ['React', 'Chart.js', 'CoinGecko API'],
    github: 'https://github.com',
    featured: false,
  },
  {
    title: 'WeatherNow',
    description: 'A beautiful weather app with location-based forecasts and animated weather icons.',
    tech: ['React', 'OpenWeather API', 'Geolocation'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
];

const Projects = () => {
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title font-mono text-center">
            <span className="text-primary">//</span> Featured Projects
          </h2>
          <p className="section-subtitle text-center mx-auto mt-4 mb-12">
            Some things I've built
          </p>
          
          {/* Featured Projects */}
          <div className="space-y-8 mb-16">
            {featuredProjects.map((project, index) => (
              <div
                key={project.title}
                className="project-card group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-mono text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Other Projects */}
          <h3 className="font-mono text-xl text-center mb-8 text-muted-foreground">
            Other Noteworthy Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {otherProjects.map((project) => (
              <div
                key={project.title}
                className="project-card group"
              >
                <div className="flex items-start justify-between mb-4">
                  <Folder className="text-primary" size={32} />
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={18} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <h4 className="font-mono font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
const skills = {
  'Languages': ['JavaScript', 'TypeScript', 'Python', 'Java', 'HTML', 'CSS','C','C++'],
  'Frontend': ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Redux'],
  'Backend': ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs'],
  'Tools': ['Git','Docker', 'Linux', 'AWS'],
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title font-mono text-center">
            <span className="text-primary">//</span> Skills & Tech Stack
          </h2>
          <p className="section-subtitle text-center mx-auto mt-4 mb-12">
            Technologies I've been working with recently
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="project-card">
                <h3 className="font-mono text-primary text-lg mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="skill-tag"
                      style={{ animationDelay: `${(categoryIndex * 100) + (skillIndex * 50)}ms` }}
                    >
                      {skill}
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

export default SkillsSection;
import { Code, Database, Server, Wrench, Globe } from 'lucide-react';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"]
    },
    {
      title: "Frontend",
      icon: <Globe className="w-6 h-6" />,
      skills: ["React.js", "Vue.js", "Tailwind CSS", "Bootstrap", "Responsive Design"]
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6" />,
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "JWT"]
    },
    {
      title: "Databases",
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL", "MongoDB", "Supabase", "PostgreSQL", "Database Design"]
    },
    {
      title: "Tools",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Git", "VS Code", "Postman", "Azure", "Vuex"]
    }
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h1 font-bold text-center text-primary mb-16">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="professional-card">
                <div className="flex items-center mb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg mr-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-primary">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="bg-background px-3 py-2 rounded-md text-foreground border border-border hover:border-primary/30 transition-colors"
                    >
                      {skill}
                    </div>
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
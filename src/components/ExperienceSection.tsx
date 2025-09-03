const ExperienceSection = () => {
  const experiences = [
    {
      company: "DiracERP Solution Pvt. Ltd",
      position: "Full Stack Developer",
      duration: "Feb 2023 – Present",
      description: "ERP module development using React.js, Vue.js, Node.js. Building scalable enterprise solutions with modern web technologies."
    },
    {
      company: "Microland Pvt. Ltd",
      position: "Full Stack Developer",
      duration: "Apr 2022 – Dec 2022",
      description: "Developed applications using React + Node.js, API integration, UI optimization. Worked on enterprise-level projects with focus on performance and scalability."
    },
    {
      company: "Tech Mahindra",
      position: "Frontend Developer Intern",
      duration: "Jun 2021 – Jun 2021",
      description: "Worked on responsive UI projects. Gained hands-on experience with modern frontend technologies and best practices."
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-h1 font-bold text-center text-primary mb-16">
            Professional Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="professional-card">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-1">
                        {exp.company}
                      </h3>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {exp.position}
                      </h4>
                    </div>
                    <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
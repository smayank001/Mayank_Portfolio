import { GraduationCap, Award } from 'lucide-react';

const EducationSection = () => {
  const education = [
    {
      degree: "B.Tech (Computer Science & Information Technology)",
      institution: "Ajay Kumar Garg Engineering College",
      duration: "2022 – 2025",
      status: "Pursuing"
    },
    {
      degree: "Diploma in Engineering",
      institution: "Ambedkar Institute of Technology",
      duration: "2019 – 2022",
      status: "Completed"
    }
  ];

  const achievements = [
    "Microsoft Certified Azure Fundamentals (2024)",
    "Runner-up in \"Make Best from Waste\" Competition",
    "Scrolls Presentation Award"
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-h1 font-bold text-center text-primary mb-16">
            Education & Achievements
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center mb-8">
                <GraduationCap className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-h2 font-semibold text-primary">Education</h3>
              </div>
              
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="professional-card">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-primary text-lg leading-tight">
                        {edu.degree}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        edu.status === 'Pursuing' 
                          ? 'bg-blue-500/20 text-blue-500' 
                          : 'bg-green-500/20 text-green-500'
                      }`}>
                        {edu.status}
                      </span>
                    </div>
                    <p className="text-foreground font-medium mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-muted-foreground">
                      {edu.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div>
              <div className="flex items-center mb-8">
                <Award className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-h2 font-semibold text-primary">Achievements & Certifications</h3>
              </div>
              
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="professional-card">
                    <div className="flex items-start">
                      <div className="bg-primary/10 rounded-full p-2 mr-4 mt-1">
                        <Award className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
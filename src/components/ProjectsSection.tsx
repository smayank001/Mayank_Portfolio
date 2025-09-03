import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Creator's Portfolio",
      description: "A personal portfolio website for a freelance client, showcasing their work and skills using modern web technologies.",
      liveDemo: "https://shoryasaxenaportfolio.netlify.app/",
      github: "https://github.com/smayank001/Creator-s_Portfolio",
      status: "completed"
    },
    {
      title: "Birthday Celebration Website",
      description: "A special occasion website designed to celebrate a birthday, featuring interactive and festive elements.",
      liveDemo: "",
      github: "https://github.com/smayank001/birthday_website",
      status: "completed"
    },
    {
      title: "AToZ Car Rentals",
      description: "Car rental platform with booking, CRUD operations, authentication, and database integration. Built with React.js and Node.js.",
      liveDemo: "https://atozcarrental.netlify.app/",
      github: "https://github.com/smayank001/CarRentalWebsite",
      status: "completed"
    },
    {
      title: "EduCRM",
      description: "CRM system with dashboards, course management, assignments, and role-based access control. Comprehensive educational management platform.",
      liveDemo: "https://educrm-frontend.vercel.app/",
      github: "",
      status: "in-progress"
    },
    {
      title: "HSRP Booking Management System",
      description: "Multi-step booking system with QR codes, payment integration, and comprehensive admin dashboard for vehicle registration.",
      liveDemo: "",
      github: "https://github.com/smayank001/Frontend_road_transport",
      status: "completed"
    },
    {
      title: "E-School Management Platform",
      description: "Role-based dashboards, attendance tracking, course management with Supabase backend. Complete school administration solution.",
      liveDemo: "",
      github: "#",
      status: "completed"
    },
    {
      title: "Food Delivery Site",
      description: "Vue.js food ordering system with shopping cart, checkout process, Vuex state management, and responsive UI design.",
      liveDemo: "",
      github: "https://github.com/smayank001/Food_Delivery_Site",
      status: "completed"
    }
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h1 font-bold text-center text-primary mb-16">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="professional-card">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-primary">
                    {project.title}
                  </h3>
                  {project.status === "in-progress" && (
                    <span className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress
                    </span>
                  )}
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex gap-4">
                  {project.liveDemo && (
                    <Button 
                      variant="default" 
                      size="sm"
                      className="btn-professional"
                      asChild
                    >
                      <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  
                  {project.github && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="btn-outline-professional"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
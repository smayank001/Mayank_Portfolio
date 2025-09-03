import { Mail, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ContactSection = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h1 font-bold mb-8">
            Let's Connect
          </h2>
          <p className="text-xl mb-12 opacity-90">
            Ready to bring your ideas to life? Let's discuss how we can work together.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 hover:bg-primary-foreground/20 transition-colors">
              <Mail className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email</h3>
              <a 
                href="mailto:mayanksaxena1262@gmail.com"
                className="hover:underline break-all"
              >
                mayanksaxena1262@gmail.com
              </a>
            </div>

            {/* LinkedIn */}
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 hover:bg-primary-foreground/20 transition-colors">
              <Linkedin className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <a 
                href="https://linkedin.com/in/mayank-saxena-02a50b217"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Connect with me
              </a>
            </div>

            {/* GitHub */}
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 hover:bg-primary-foreground/20 transition-colors">
              <Github className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <a 
                href="https://github.com/smayank001"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                View my code
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary"
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <a href="mailto:mayanksaxena1262@gmail.com">
                <Mail className="w-5 h-5 mr-2" />
                Send Email
              </a>
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <a 
                href="https://linkedin.com/in/mayank-saxena-02a50b217"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn Profile
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
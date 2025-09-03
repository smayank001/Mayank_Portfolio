const AboutSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h1 font-bold text-center text-primary mb-16">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Professional Photo */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/10">
                  <img
                    src="./mayankpic.jpg"
                    alt="Mayank Saxena - Full Stack Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full -z-10"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent rounded-full -z-10"></div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-h2 font-semibold text-primary">
                  Full Stack Developer
                </h3>
                <p className="text-lg text-foreground leading-relaxed">
                  Full Stack Developer with{" "}
                  <strong>1.2+ years of experience</strong> in React.js, Vue.js,
                  Node.js, and scalable architectures.
                </p>
                <p className="text-lg text-foreground leading-relaxed">
                  Skilled in frontend & backend development, responsive design,
                  REST APIs, and database-driven applications. Passionate about
                  creating efficient, user-friendly solutions that drive
                  business growth.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                <div className="professional-card">
                  <h4 className="font-semibold text-primary mb-2">
                    Experience
                  </h4>
                  <p className="text-muted-foreground">1.2+ Years</p>
                </div>
                <div className="professional-card">
                  <h4 className="font-semibold text-primary mb-2">Focus</h4>
                  <p className="text-muted-foreground">
                    Full Stack Development
                  </p>
                </div>
                <div className="professional-card">
                  <h4 className="font-semibold text-primary mb-2">
                    Specialization
                  </h4>
                  <p className="text-muted-foreground">React & Node.js</p>
                </div>
                <div className="professional-card">
                  <h4 className="font-semibold text-primary mb-2">Education</h4>
                  <p className="text-muted-foreground">B.Tech CS & IT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
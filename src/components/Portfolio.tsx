import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const projects = [
    {
      title: "TechFlow",
      category: "Technology",
      service: "Brand Video",
      year: "2025",
      description: "A dynamic brand video showcasing cutting-edge technology solutions"
    },
    {
      title: "FitLife",
      category: "Health and Wellness", 
      service: "Campaign Video",
      year: "2025",
      description: "Motivational fitness campaign that drives engagement"
    },
    {
      title: "EcoVibe",
      category: "Sustainability",
      service: "Documentary Style",
      year: "2025", 
      description: "Environmental documentary highlighting sustainable practices"
    },
    {
      title: "Urban Eats",
      category: "Food & Beverage",
      service: "Commercial",
      year: "2025",
      description: "Mouth-watering food commercial with cinematic quality"
    },
    {
      title: "NextGen",
      category: "Education",
      service: "Explainer Video",
      year: "2025",
      description: "Educational content that simplifies complex concepts"
    },
    {
      title: "StyleHub",
      category: "Fashion",
      service: "Fashion Film",
      year: "2025",
      description: "High-fashion video with artistic direction"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-display mb-6">
            It's not just videos.
            <br />
            It's the results
            <br />
            that speak.
          </h2>
          
          <Button variant="default" size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transform transition-all duration-200">
            Contact us
          </Button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group cursor-pointer animate-fade-in"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              {/* Video Thumbnail Placeholder */}
              <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden group-hover:scale-105 transition-all duration-500 relative">
                <div className="w-full h-full bg-gradient-to-br from-brand-purple/20 to-brand-purple-light/20 flex items-center justify-center group-hover:from-brand-purple/30 group-hover:to-brand-purple-light/30 transition-all duration-500">
                  <div className="text-center text-muted-foreground group-hover:text-brand-purple transition-colors duration-300">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-brand-purple/10 flex items-center justify-center group-hover:bg-brand-purple/20 group-hover:scale-110 transition-all duration-300">
                      <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-sm font-medium">Play Video</div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">
                  {project.year} • {project.category} • {project.service}
                </div>
                
                <h3 className="text-xl font-bold group-hover:text-brand-purple transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
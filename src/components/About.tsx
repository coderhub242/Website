import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="animate-fade-in-up">
            <h2 className="text-display mb-8">
              Creating Iconic
              <br />
              Videos Daily.
            </h2>
            
            <p className="text-subtitle text-muted-foreground mb-8 leading-relaxed">
              Your brand has a story. We make sure it's seen, felt and remembered. 
              We edit videos, build visual narratives and create moments that turn 
              viewers into customers.
            </p>

            <Button variant="outline" size="lg" className="transition-smooth hover:bg-brand-purple hover:text-white hover:border-brand-purple hover:scale-105 transform">
              Learn More
            </Button>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-8 animate-slide-in-right">
            <div className="text-sm font-medium text-muted-foreground mb-6">
              Modernists:
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2 group hover:scale-105 transform transition-all duration-300">
                <div className="text-2xl font-bold group-hover:text-brand-purple transition-colors">[50+]</div>
                <div className="text-sm text-muted-foreground">Video Campaigns</div>
              </div>
              
              <div className="space-y-2 group hover:scale-105 transform transition-all duration-300">
                <div className="text-2xl font-bold group-hover:text-brand-purple transition-colors">[80+]</div>
                <div className="text-sm text-muted-foreground">Brand Videos</div>
              </div>
              
              <div className="space-y-2 group hover:scale-105 transform transition-all duration-300">
                <div className="text-2xl font-bold group-hover:text-brand-purple transition-colors">[200+]</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              
              <div className="space-y-2 group hover:scale-105 transform transition-all duration-300">
                <div className="text-2xl font-bold group-hover:text-brand-purple transition-colors">[25+]</div>
                <div className="text-sm text-muted-foreground">Motion Graphics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
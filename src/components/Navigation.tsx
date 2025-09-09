import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border animate-slide-in-left">
      <div className="container-wide flex items-center justify-between py-4">
        {/* Logo */}
        <div className="text-xl font-bold hover:text-brand-purple transition-smooth cursor-pointer">
          ONX-STUDIO
        </div>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-sm font-medium transition-smooth hover:text-brand-purple relative group">
            <span>Home</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="text-sm font-medium transition-smooth hover:text-brand-purple relative group">
            <span>About</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="text-sm font-medium transition-smooth hover:text-brand-purple relative group">
            <span>Services</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="text-sm font-medium transition-smooth hover:text-brand-purple relative group">
            <span>Work</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="text-sm font-medium transition-smooth hover:text-brand-purple relative group">
            <span>Contact</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Right side - Social + CTA */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-3 text-sm">
            <a href="#" className="transition-smooth hover:text-brand-purple hover:scale-105 transform">Instagram</a>
            <a href="#" className="transition-smooth hover:text-brand-purple hover:scale-105 transform">LinkedIn</a>
            <a href="#" className="transition-smooth hover:text-brand-purple hover:scale-105 transform">Email</a>
          </div>
          <Button variant="default" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transform transition-all duration-200">
            Let's Talk →
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
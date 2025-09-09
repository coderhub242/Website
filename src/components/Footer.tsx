const Footer = () => {
  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">ONX-STUDIO</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              We are a video editing studio that helps businesses tell their stories 
              through compelling visual content that drives results.
            </p>
            
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">
                Instagram
              </a>
              <a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">
                Email
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Home</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">About</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Services</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Work</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Contact</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Brand Videos</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Commercials</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Motion Graphics</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Social Content</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-brand-purple transition-smooth">Post-Production</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 ONX-STUDIO. All rights reserved.
          </p>
          
          <div className="flex space-x-6 text-sm text-muted-foreground mt-4 sm:mt-0">
            <a href="#" className="hover:text-brand-purple transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-brand-purple transition-smooth">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
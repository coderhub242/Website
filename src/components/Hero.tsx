const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Main Content */}
      <div className="container-wide pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - Tagline */}
          <div className="lg:col-span-3 animate-slide-in-left">
            <div className="space-y-2">
              <div className="text-subtitle">Strategy, Editing,</div>
              <div className="text-subtitle">Performance</div>
            </div>
            
            <div className="mt-8 space-y-2">
              <div className="text-subtitle">We are a video editing studio</div>
              <div className="text-subtitle">that helps businesses.</div>
            </div>

            <div className="mt-12">
              <button className="text-sm font-medium text-primary hover:text-brand-purple transition-smooth group">
                <span className="relative">
                  Play Showreel
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all duration-300 group-hover:w-full"></span>
                </span>
              </button>
            </div>
          </div>

          {/* Center Column - Main Logo */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-hero font-black tracking-tighter animate-scale-in relative">
                <span className="bg-gradient-to-r from-foreground via-foreground to-brand-purple bg-clip-text text-transparent animate-hero-glow">
                  ONX-STUDIO
                </span>
              </h1>
            </div>
          </div>

          {/* Right Column - Navigation */}
          <div className="lg:col-span-3 lg:text-right animate-slide-in-right">
            <div className="space-y-2 text-sm">
              <div className="font-medium">Video Editing Studio</div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 lg:mt-32 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
          {/* Alert Banner */}
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 text-sm group">
              <span className="text-destructive font-bold animate-pulse">[ ! ]</span>
              <span className="font-medium">Be the brand they never stop watching</span>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-4xl">
            <p className="text-subtitle text-muted-foreground leading-relaxed">
              Video content isn't static anymore. Today's brands need energy, personality and meaning. 
              We bring together strategy, editing and storytelling to create video experiences that grab 
              attention, move fast and make people feel.
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in" style={{ animationDelay: '2s', animationFillMode: 'both' }}>
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center cursor-pointer hover:border-brand-purple transition-smooth">
            <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-bounce-slow"></div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-1/4 right-10 w-32 h-32 bg-brand-purple/5 rounded-full animate-hero-glow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/4 left-10 w-24 h-24 bg-brand-purple/10 rounded-full animate-hero-glow" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Hero;
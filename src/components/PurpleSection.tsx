const PurpleSection = () => {
  return (
    <section className="py-24 bg-gradient-purple relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/15 rounded-full"></div>
      </div>

      <div className="container-wide relative">
        <div className="max-w-4xl">
          <h2 className="text-display text-white mb-8 leading-tight">
            Transform your brand with videos that captivate, engage, and convert.
          </h2>
          
          <p className="text-subtitle text-white/90 mb-12 leading-relaxed">
            From concept to final cut, we craft video content that tells your story, 
            builds your brand, and drives real business results. Ready to make an impact?
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-white text-brand-purple font-semibold rounded-lg hover:bg-white/90 transition-smooth">
              Start Your Project
            </button>
            
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-brand-purple transition-smooth">
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurpleSection;
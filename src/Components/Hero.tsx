const Hero = () => {
  return (
  <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#fbeee6]">
      {/* Background Pattern/Texture Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(213, 165, 116, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="z-10 space-y-8">
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-[#a67c52] leading-tight">
                YOUR
              </h1>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-[#a67c52] leading-tight">
                AI-POWERED
              </h1>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-[#a67c52] leading-tight">
                DERMATOLOGIST
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-[#a67c52] text-lg md:text-xl font-serif font-light tracking-wide max-w-md">
              Where Your AI-powered Dermatologist Tells a Story
            </p>

            {/* CTA Button */}
            <button className="px-8 py-3 bg-[#a67c52] text-white font-semibold tracking-wider hover:bg-[#8b6a47] hover:text-white transition-all duration-300 text-base">
              <span className="flex items-center">
                Book Now
                <span className="ml-2">→</span>
              </span>
            </button>
          </div>

          {/* Right Content - Image */}
          <div className="relative z-10">
            <div className="relative">
        
              

              {/* Image Container */}
              <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden">
                <img
                  src="/heroo.png"
                  alt="skin image"
                  className="w-full h-full object-cover"
                />
              </div>

              
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-24 text-[#e7c7a1]" preserveAspectRatio="none" viewBox="0 0 1440 74" fill="none">
          <path d="M0 74V0C240 49.3333 480 74 720 74C960 74 1200 49.3333 1440 0V74H0Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;

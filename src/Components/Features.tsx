const Features = () => {
  const features = [
    {
      id: 1,
      icon: "🔍",
      title: "AI-Powered Analysis",
      description: "Advanced machine learning detects skin conditions with precision"
    },
    {
      id: 2,
      icon: "⚡",
      title: "Instant Results",
      description: "Get comprehensive skin analysis in just seconds"
    },
    {
      id: 3,
      icon: "💡",
      title: "Personalized Recommendations",
      description: "Receive tailored skincare advice based on your skin type"
    },
    {
      id: 4,
      icon: "📊",
      title: "Real-Time Tracking",
      description: "Monitor your skin health progress over time with detailed reports"
    }
  ];

  return (
    <section id="features" className="py-20 bg-[#fbeee6]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-light text-[#a67c52] mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-[#a67c52] font-light max-w-2xl mx-auto">
            Discover what makes SkinScan the ultimate AI dermatologist for personalized skincare
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-[#fbeee6] rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              {/* Icon */}
              <div className="text-6xl mb-4 flex justify-center">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-serif font-semibold text-[#a67c52] mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[#a67c52] font-light text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

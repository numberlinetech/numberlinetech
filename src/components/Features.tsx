import { useEffect, useRef } from 'react';

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      iconSrc: '/AI-Powered Queue Prioritization(Features).svg',
      title: 'AI-Powered Queue Prioritization',
      description: 'Machine learning algorithms analyze code changes, dependencies, and historical failure patterns to intelligently reorder your test queue.',
      color: 'from-[#CF0F47] to-[#FF0B55]',
    },
    {
      iconSrc: '/Predictive Testing Order(Features).svg',
      title: 'Predictive Testing Order',
      description: 'Reduce release bottlenecks by running the most critical tests first. Our AI predicts which tests are most likely to fail based on your code changes.',
      color: 'from-[#FF0B55] to-[#CF0F47]',
    },
    {
      iconSrc: '/Automated Redundancy Detection(Features).svg',
      title: 'Automated Redundancy Detection',
      description: 'Identify and eliminate duplicate test coverage automatically. Save time and resources by running only the tests that matter.',
      color: 'from-[#CF0F47] to-[#FF0B55]',
    },
    {
      iconSrc: '/Real-time Health Score(Features).svg',
      title: 'Real-time Health Score',
      description: 'Monitor your test execution health with our comprehensive scoring system. Get instant insights into test reliability and coverage.',
      color: 'from-[#FF0B55] to-[#CF0F47]',
    },
    {
      iconSrc: '/CICD Integration(Features).svg',
      title: 'CI/CD Integration',
      description: 'Seamlessly integrate with Jenkins, GitHub Actions, GitLab CI, Azure DevOps, and more. Works with your existing development workflow.',
      color: 'from-[#CF0F47] to-[#FF0B55]',
    },
    {
      iconSrc: '/Performance Analytics(Features).svg',
      title: 'Performance Analytics',
      description: 'Track release performance over time with detailed analytics and trend reports. Make data-driven decisions to optimize your testing strategy.',
      color: 'from-[#FF0B55] to-[#CF0F47]',
    },
  ];

  return (
    <section ref={sectionRef} id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5">
        <img
          src="/featuresbg.png"
          alt="Features background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-4 px-6 rounded-3xl shadow-3d bg-white/50 backdrop-blur-sm">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            Discover <span className="gradient-text">smart features</span>
            </h2>
            <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src="/featuresbg.png"
                alt="Features"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Designed for smarter software testing
          </p>
        </div>

        {/* Bookshelf Layout */}
        <div className="space-y-8">
          {/* First Shelf */}
          <div className="relative">
            {/* Shelf */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4">
              {features.slice(0, 3).map((feature, index) => (
                <div
                  key={index}
                  className="scroll-reveal group relative"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Book/Card */}
                  <div className="h-80 bg-white rounded-lg shadow-2xl transform hover:-translate-y-4 hover:rotate-2 transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-[#CF0F47]/30">
                    {/* Card Content */}
                    <div className="h-full p-6 flex flex-col relative">
                      {/* Icon at top */}
                      <div className="flex justify-center mb-4">
                        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform p-3`}>
                          <img src={feature.iconSrc} alt={feature.title} className="w-full h-full object-contain" />
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold mb-3 text-center group-hover:text-[#CF0F47] transition-colors">
                        {feature.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed text-sm flex-1">
                        {feature.description}
                      </p>
                      
                      {/* Decorative book pages effect */}
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gray-100" />
                      <div className="absolute right-1 top-0 bottom-0 w-1 bg-gray-50" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Second Shelf */}
          <div className="relative">
            {/* Shelf */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4">
              {features.slice(3, 6).map((feature, index) => (
                <div
                  key={index + 3}
                  className="scroll-reveal group relative"
                  style={{ animationDelay: `${(index + 3) * 0.1}s` }}
                >
                  {/* Book/Card */}
                  <div className="h-80 bg-white rounded-lg shadow-2xl transform hover:-translate-y-4 hover:rotate-2 transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-[#CF0F47]/30">
                    {/* Card Content */}
                    <div className="h-full p-6 flex flex-col relative">
                      {/* Icon at top */}
                      <div className="flex justify-center mb-4">
                        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform p-3`}>
                          <img src={feature.iconSrc} alt={feature.title} className="w-full h-full object-contain" />
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold mb-3 text-center group-hover:text-[#CF0F47] transition-colors">
                        {feature.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed text-sm flex-1">
                        {feature.description}
                      </p>
                      
                      {/* Decorative book pages effect */}
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gray-100" />
                      <div className="absolute right-1 top-0 bottom-0 w-1 bg-gray-50" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}

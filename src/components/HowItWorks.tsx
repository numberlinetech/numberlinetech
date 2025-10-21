import { useEffect, useRef } from 'react';

export default function HowItWorks() {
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

  const steps = [
    {
      iconSrc: '/Code Push.svg',
      title: 'Upload Your Builds',
      description: 'Add new builds to the dashboard.',
      detail: 'Easily import your latest builds and prepare them for automated analysis.',
    },
    {
      iconSrc: '/AI Analysis.svg',
      title: 'AI Analysis',
      description: 'Our AI ranks and prioritizes based on testing impact.',
      detail: 'Intelligently evaluates build importance, reducing manual effort and boosting testing accuracy.',
    },
    {
      iconSrc: '/Queue Optimization.svg',
      title: 'Accelerate Testing',
      description: 'Teams focus on high-priority builds, releasing faster and smarter.',
      detail: 'Empowers teams to streamline workflows, eliminate delays, and deliver quality releases quickly.',
    },
    {
      iconSrc: '/Real-time Execution.svg',
      title: 'Monitor Performance',
      description: 'Track results in real time for continuous improvement.',
      detail: 'Gain instant insights into test outcomes, system stability, and overall release health.',
    },
  ];

  return (
    <section ref={sectionRef} id="how-it-works" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5">
        <img
          src="/howitworksbg.png"
          alt="How it works background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-4 px-6 rounded-3xl shadow-3d bg-white/50 backdrop-blur-sm">
            <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src="/howitworksbg.png"
                alt="How It Works"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            Our Smart <span className="gradient-text">Process</span>
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          AI prioritizes builds, streamlining testing for faster releases
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#CF0F47] via-[#FF0B55] to-[#CF0F47] transform -translate-y-1/2" style={{ width: 'calc(100% - 8rem)', left: '4rem' }} />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="scroll-reveal" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="relative bg-white rounded-2xl p-8 shadow-3d-hover border border-gray-100 hover:border-[#CF0F47]/30 transition-all h-full">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-[#CF0F47] to-[#FF0B55] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>

                  <div className="mt-6 mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 mb-4">
                      <img src={step.iconSrc} alt={step.title} className="w-full h-full object-contain" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600 mb-3">{step.description}</p>
                  <p className="text-sm text-gray-500">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 scroll-reveal">
          <div className="bg-white rounded-2xl shadow-3d p-8 border border-gray-100">
            <h3 className="text-2xl font-bold mb-6 text-center">Visual Pipeline Flow</h3>

            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-4">
              <div className="flex-1 text-center">
                <div className="bg-gray-100 rounded-lg p-6 mb-3 hover:bg-[#FFDED4] transition-colors">
                  <div className="w-16 h-16 mx-auto mb-2">
                    <img src="/Code Commit(Visual Pipeline Flow).svg" alt="Code Commit" className="w-full h-full object-contain" />
                  </div>
                  <div className="font-mono text-sm text-gray-600">git push origin main</div>
                </div>
                <div className="text-sm font-semibold">Code Commit</div>
              </div>

              <div className="text-[#CF0F47] rotate-90 md:rotate-0">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>

              <div className="flex-1 text-center">
                <div className="bg-gray-100 rounded-lg p-6 mb-3 hover:bg-[#FFDED4] transition-colors relative overflow-hidden">
                  <div className="w-16 h-16 mx-auto mb-2 relative z-10">
                    <img src="/AI Reordering Engine(Visual Pipeline Flow).svg" alt="AI Reordering Engine" className="w-full h-full object-contain" />
                  </div>
                  <div className="font-mono text-sm text-gray-600 relative z-10">AI Processing...</div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#CF0F47]/10 to-transparent animate-pulse" />
                </div>
                <div className="text-sm font-semibold">AI Reordering Engine</div>
              </div>

              <div className="text-[#CF0F47] rotate-90 md:rotate-0">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>

              <div className="flex-1 text-center">
                <div className="bg-gray-100 rounded-lg p-6 mb-3 hover:bg-[#FFDED4] transition-colors">
                  <div className="w-16 h-16 mx-auto mb-2">
                    <img src="/Priority Pipeline(Visual Pipeline Flow).svg" alt="Priority Pipeline" className="w-full h-full object-contain" />
                  </div>
                  <div className="font-mono text-sm text-gray-600">Optimized Queue</div>
                </div>
                <div className="text-sm font-semibold">Priority Pipeline</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center scroll-reveal">
          <div className="inline-flex items-center space-x-2 bg-[#FFDED4] text-[#CF0F47] px-6 py-3 rounded-full font-semibold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Average 40% reduction in release time</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

export default function About() {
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

  const values = [
    {
      iconSrc: '/Our Mission.svg',
      title: 'Our Mission',
      description: 'To empower developers with intelligent automation that prioritizes builds, reduces testing delays, and accelerates software delivery globally.',
    },
    {
      iconSrc: '/Our Team.svg',
      title: 'Our Team',
      description: 'Experts in AI systems, DevOps automation, and software quality engineering committed to enhancing testing efficiency and performance accuracy.',
    },
    {
      iconSrc: '/Our Commitment.svg',
      title: 'Our Commitment',
      description: 'Delivering high-end AI solutions built on reliability, scalability, and customer-driven innovation for seamless enterprise integration.',
    },
    {
      iconSrc: '/Our Vision.svg',
      title: 'Our Vision',
      description: 'To make AI-powered build prioritization accessible to every development team, driving faster and smarter software releases worldwide.',
    },
  ];

  const stats = [
    { value: '400+', label: 'High-Performance Engineering Teams ' },
    { value: '3M+', label: 'Builds Prioritized Daily' },
    { value: '50%', label: 'Faster Release Cycles' },
    { value: '95.5%', label: 'Queue Optimization Accuracy' },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5">
        <img
          src="/aboutbg.png"
          alt="About background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-4 px-6 rounded-3xl shadow-3d bg-white/50 backdrop-blur-sm">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            Get to <span className="gradient-text">Know Us</span>
            </h2>
            <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src="/aboutbg.png"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Founded in 2022, we’re redefining software testing through AI-powered build prioritization that streamlines release pipelines for modern development teams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className="scroll-reveal text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#CF0F47] to-[#FF0B55] mb-6 shadow-lg p-3">
                <img src={value.iconSrc} alt={value.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="scroll-reveal bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-3d p-12 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                Meet Our <span className="gradient-text">Founder</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-bold text-[#CF0F47]">Chris Edwardson</h4>
                  <p className="text-gray-600">Founder & CEO</p>
                </div>
                <p className="text-gray-700 leading-relaxed">
                Over 15 years of experience in AI automation and DevOps innovation, Chris founded NumberLineTech to eliminate testing delays through intelligent build queue optimization. His forward-thinking approach blends advanced AI algorithms with real-world development insight. Under his leadership, NumberLineTech has evolved from a startup into a trusted enterprise solution powering thousands of optimized builds daily.
                </p>
               
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-[#CF0F47] to-[#FF0B55] rounded-2xl p-8 text-white">
                <div className="space-y-6">
                  <div>
                    <div className="text-sm opacity-90 mb-1">Company</div>
                    <div className="text-2xl font-bold">NumberLine Tech</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">Founded</div>
                    <div className="text-2xl font-bold">April 20, 2022</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">Headquarters</div>
                    <div className="text-lg font-semibold">
                      7304 DeBarr Rd<br />
                      Anchorage, AK 99504<br />
                      United States
                    </div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90 mb-1">Contact</div>
                    <div className="text-lg font-semibold">+1 248-636-2104</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-reveal">
          <h3 className="text-3xl font-bold text-center mb-12">
            Trusted by <span className="gradient-text">Teams Worldwide</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-3d-hover border border-gray-100"
              >
                <div className="text-4xl font-black gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>

          
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [leftSlide, setLeftSlide] = useState(0);
  const [rightSlide, setRightSlide] = useState(0);
  
  const leftSlides = [
    '/hero1.svg',
    '/hero2.svg',
    '/hero3.svg',
    
  ];

  const rightSlides = [
    '/hero4.svg',
    '/hero5.svg',
    '/hero6.svg',
    
  ];

  useEffect(() => {
    const leftInterval = setInterval(() => {
      setLeftSlide((prev) => (prev + 1) % leftSlides.length);
    }, 5000);
    return () => clearInterval(leftInterval);
  }, [leftSlides.length]);

  useEffect(() => {
    const rightInterval = setInterval(() => {
      setRightSlide((prev) => (prev - 1 + rightSlides.length) % rightSlides.length);
    }, 5000);
    return () => clearInterval(rightInterval);
  }, [rightSlides.length]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20"
    >
      {/* Left Side Carousel with 3D Effect - Clockwise Rotation - Hidden on iPad and below */}
      <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[24%] z-0 overflow-hidden" style={{ perspective: '1500px' }}>
        {leftSlides.map((slide, index) => {
          const offset = (index - leftSlide + leftSlides.length) % leftSlides.length;
          const isActive = offset === 0;
          const isPrev = offset === leftSlides.length - 1;
          const isNext = offset === 1;
          
          let transform = 'translateX(-100%) rotateY(0deg)';
          let opacity = 0;
          let zIndex = 0;
          
          if (isActive) {
            transform = 'translateX(0) translateZ(0) rotateY(15deg) scale(1)';
            opacity = 1;
            zIndex = 3;
          } else if (isPrev) {
            transform = 'translateX(-30%) translateZ(-150px) rotateY(5deg) scale(0.85)';
            opacity = 0.4;
            zIndex = 1;
          } else if (isNext) {
            transform = 'translateX(30%) translateZ(-150px) rotateY(25deg) scale(0.85)';
            opacity = 0.4;
            zIndex = 2;
          }
          
          return (
            <div
              key={`left-${index}`}
              className="absolute inset-0 transition-all duration-1000 ease-in-out"
              style={{
                transform,
                opacity,
                zIndex,
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={slide}
                alt={`Left Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white z-10" />
      </div>

      {/* Right Side Carousel with 3D Effect - Counter-Clockwise Rotation */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[24%] z-0 overflow-hidden" style={{ perspective: '1500px' }}>
        {rightSlides.map((slide, index) => {
          const offset = (index - rightSlide + rightSlides.length) % rightSlides.length;
          const isActive = offset === 0;
          const isPrev = offset === rightSlides.length - 1;
          const isNext = offset === 1;
          
          let transform = 'translateX(100%) rotateY(0deg)';
          let opacity = 0;
          let zIndex = 0;
          
          if (isActive) {
            transform = 'translateX(0) translateZ(0) rotateY(-15deg) scale(1)';
            opacity = 1;
            zIndex = 3;
          } else if (isPrev) {
            transform = 'translateX(-30%) translateZ(-150px) rotateY(-5deg) scale(0.85)';
            opacity = 0.4;
            zIndex = 1;
          } else if (isNext) {
            transform = 'translateX(30%) translateZ(-150px) rotateY(-25deg) scale(0.85)';
            opacity = 0.4;
            zIndex = 2;
          }
          
          return (
            <div
              key={`right-${index}`}
              className="absolute inset-0 transition-all duration-1000 ease-in-out"
              style={{
                transform,
                opacity,
                zIndex,
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={slide}
                alt={`Right Slide ${index + 1}`}
                className="w-full h-full object-cover"
                style={{ opacity: window.innerWidth < 1024 ? 0.75 : 1 }}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white z-10 lg:block" />
        {/* White overlay for iPad and below */}
        <div className="absolute inset-0 bg-white/90 z-10 lg:hidden" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 md:py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-8 sm:space-y-10">
          

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] font-black leading-tight max-w-4xl perspective-1000">
            <span className="inline-block preserve-3d animate-float text-black" style={{
              transform: 'translateZ(20px)',
            }}>
              Optimized Testing,
            </span>
            <br />
            <span className="inline-block gradient-text preserve-3d animate-float" style={{
              transform: 'translateZ(40px)',
              animationDelay: '0.3s',
            }}>
              Rapid Delivery
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-black font-semibold max-w-4xl leading-relaxed px-2 sm:px-0">
          We're an AI-powered software testing dashboard that automatically prioritizes your build. Streamline testing cycles and ship updates with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full sm:w-auto px-2 sm:px-0">
              <a
                href="http://app.numberlinetech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 sm:px-10 sm:py-5 bg-[#CF0F47] text-white font-bold rounded-lg hover:bg-[#FF0B55] transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-3 text-base sm:text-lg"
              >
                <span>Begin Trial</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => scrollToSection('demo')}
                className="group px-8 py-4 sm:px-10 sm:py-5 bg-white text-[#CF0F47] font-bold rounded-lg border-2 border-[#CF0F47] hover:bg-[#CF0F47] hover:text-white transition-all shadow-lg flex items-center justify-center space-x-3 text-base sm:text-lg"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>View Demo</span>
              </button>
            </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10 pt-6 px-2">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#CF0F47]">40%</div>
              <div className="text-sm sm:text-base text-gray-600">Faster Testing</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#CF0F47]">60%</div>
              <div className="text-sm sm:text-base text-gray-600">Fewer Delays</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#CF0F47]">99.9%</div>
              <div className="text-sm sm:text-base text-gray-600">Reliable Builds</div>
            </div>
          </div>

          {/* Carousel indicators - Only show right carousel indicator on iPad and below */}
          <div className="flex flex-col items-center space-y-4 pt-8 sm:pt-10">
            {/* Left carousel indicators - Hidden on iPad and below */}
            <div className="hidden lg:flex items-center space-x-4">
              <span className="text-sm text-gray-500 font-medium">Left</span>
              <div className="flex space-x-3">
                {leftSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setLeftSlide(index)}
                    className={`h-3 sm:h-4 rounded-full transition-all duration-300 ${
                      index === leftSlide
                        ? 'bg-[#CF0F47] w-8 sm:w-10'
                        : 'bg-gray-400 hover:bg-gray-600 w-3 sm:w-4'
                    }`}
                    aria-label={`Go to left slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            {/* Right carousel indicators */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 font-medium lg:inline hidden">Right</span>
              <div className="flex space-x-3">
                {rightSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setRightSlide(index)}
                    className={`h-3 sm:h-4 rounded-full transition-all duration-300 ${
                      index === rightSlide
                        ? 'bg-[#CF0F47] w-8 sm:w-10'
                        : 'bg-gray-400 hover:bg-gray-600 w-3 sm:w-4'
                    }`}
                    aria-label={`Go to right slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <button
          onClick={() => scrollToSection('features')}
          className="text-gray-400 hover:text-[#CF0F47] transition-colors"
          aria-label="Scroll to features"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ['hero', 'features', 'how-it-works', 'pricing', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for header

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll(); // Check on mount
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2 group"
            aria-label="NumberLineTech Home"
          >
            <img 
              src="/logo.svg" 
              alt="NumberLineTech Logo" 
              className="h-10 w-auto transition-transform group-hover:scale-105"
            />
          </button>

          <nav className="hidden lg:flex items-center space-x-2">
            <button
              onClick={() => scrollToSection('features')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                activeSection === 'features'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                activeSection === 'how-it-works'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                activeSection === 'pricing'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                activeSection === 'about'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                activeSection === 'contact'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="http://app.numberlinetech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-[#CF0F47] text-white font-semibold rounded-lg hover:bg-[#FF0B55] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-gray-700 hover:text-[#CF0F47] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden nav-blur border-t border-gray-200">
          <nav className="px-4 py-6 space-y-3">
            <button
              onClick={() => scrollToSection('features')}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeSection === 'features'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeSection === 'how-it-works'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeSection === 'pricing'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeSection === 'about'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeSection === 'contact'
                  ? 'text-white bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] shadow-lg'
                  : 'text-gray-700 hover:text-[#CF0F47] hover:bg-gray-100'
              }`}
            >
              Contact
            </button>
            <div className="pt-4">
              <a
                href="http://app.numberlinetech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 bg-[#CF0F47] text-white font-semibold rounded-lg hover:bg-[#FF0B55] transition-colors text-center"
              >
                Get Started
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
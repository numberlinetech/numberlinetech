import { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import LiveDemo from './components/LiveDemo';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Footer, { FooterRef } from './components/Footer';
import CookieConsent from './components/CookieConsent';

function App() {
  const footerRef = useRef<FooterRef>(null);

  const handlePrivacyClick = () => {
    footerRef.current?.openPrivacyPolicy();
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <LiveDemo />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer ref={footerRef} />
      <CookieConsent onPrivacyClick={handlePrivacyClick} />
    </div>
  );
}

export default App;

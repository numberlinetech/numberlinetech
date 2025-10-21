import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { X, Twitter, Facebook, Youtube, Linkedin } from 'lucide-react';

export interface FooterRef {
  openPrivacyPolicy: () => void;
  openTermsOfService: () => void;
}

const Footer = forwardRef<FooterRef>((_props, ref) => {
  const footerRef = useRef<HTMLElement>(null);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  useImperativeHandle(ref, () => ({
    openPrivacyPolicy: () => setShowPrivacy(true),
    openTermsOfService: () => setShowTerms(true),
  }));

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

    const elements = footerRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <footer ref={footerRef} className="bg-black text-white py-12 relative mt-32">
        {/* Half Circle Curved top border */}
        <div className="absolute top-0 left-0 right-0 overflow-hidden" style={{ height: '150px', transform: 'translateY(-149px)' }}>
          <svg
            viewBox="0 0 1440 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 150 Q720 0 1440 150 L1440 150 L0 150 Z"
              fill="#000000"
            />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Left Footer Image */}
          <div className="hidden lg:block absolute left-0 top-1/2 transform -translate-y-1/2 w-48 xl:w-64 opacity-30">
            <img
              src="/footer.png"
              alt="Footer decoration"
              className="w-full h-auto"
            />
          </div>

          {/* Right Footer Image */}
          <div className="hidden lg:block absolute right-0 top-1/2 transform -translate-y-1/2 w-48 xl:w-64 opacity-30">
            <img
              src="/footer.png"
              alt="Footer decoration"
              className="w-full h-auto transform scale-x-[-1]"
            />
          </div>

          <div className="text-center relative z-10">
            {/* Logo */}
            <div className="scroll-reveal mb-6">
              <div className="flex items-center justify-center mb-4">
                <img 
                  src="/logo.svg" 
                  alt="NumberLineTech Logo" 
                  className="h-12 w-auto bg-white rounded-full "
                />
              </div>
            </div>

            {/* Elevator Pitch */}
            <div className="scroll-reveal mb-8" style={{ animationDelay: '0.1s' }}>
              <p className="text-gray-400 text-base leading-relaxed max-w-2xl mx-auto">
              At NumberLineTech.com, our AI-powered dashboards automatically prioritize your build queue, helping teams test smarter, reduce delays, and release software faster with confidence.
              </p>
            </div>

            {/* Social Media Links */}
            <div className="scroll-reveal mb-6 flex justify-center space-x-6" style={{ animationDelay: '0.15s' }}>
              <a
                href="https://x.com/NumberlineTech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582473831800"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@NumberLineTech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                aria-label="Subscribe to our YouTube channel"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://www.pinterest.com/NumberLineTech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                aria-label="Follow us on Pinterest"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.096.120.11.225.82.409-.09.402-.297 1.216-.335 1.388-.051.238-.165.296-.402.179-1.501-.69-2.438-2.875-2.438-4.618 0-3.79 2.749-7.271 7.92-7.271 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.986C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/numberline-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                aria-label="Connect with us on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Links */}
            <div className="scroll-reveal mb-8" style={{ animationDelay: '0.2s' }}>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
                <button
                  onClick={() => scrollToSection('features')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  How It Works
                </button>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
                <span className="text-gray-600">|</span>
                <button
                  onClick={() => setShowPrivacy(true)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setShowTerms(true)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </div>
            </div>

            {/* Copyright */}
            <div className="scroll-reveal border-t border-gray-800 pt-6" style={{ animationDelay: '0.3s' }}>
              <div className="text-gray-500 text-xs">
                © {new Date().getFullYear()} NumberLine Tech. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>

      {showPrivacy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-3xl font-bold">Privacy Policy</h2>
              <button
                onClick={() => setShowPrivacy(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close privacy policy"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 prose prose-sm max-w-none">
              <p className="text-gray-600 mb-4">Last updated: October 14, 2025</p>
              <p className="text-gray-700 leading-relaxed mb-4">This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
              <p className="text-gray-700 leading-relaxed mb-6">We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
              
              <h2 className="text-2xl font-bold mt-8 mb-4">Interpretation and Definitions</h2>
              <h3 className="text-xl font-bold mb-3">Interpretation</h3>
              <p className="text-gray-700 leading-relaxed mb-4">The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
              
              <h3 className="text-xl font-bold mb-3">Definitions</h3>
              <p className="text-gray-700 leading-relaxed mb-2">For the purposes of this Privacy Policy:</p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-700">
                <li><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</li>
                <li><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
                <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to numberlinetech, 7304 DeBarr Rd, Anchorage, AK 99504, United States.</li>
                <li><strong>Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.</li>
                <li><strong>Country</strong> refers to: Alaska, United States</li>
                <li><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
                <li><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</li>
                <li><strong>Service</strong> refers to the Website.</li>
                <li><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company.</li>
                <li><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.</li>
                <li><strong>Website</strong> refers to numberlinetech, accessible from <a href="https://numberlinetech.com/" className="text-[#CF0F47] hover:underline" target="_blank" rel="noopener noreferrer">https://numberlinetech.com/</a></li>
                <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Collecting and Using Your Personal Data</h2>
              <h3 className="text-xl font-bold mb-3">Types of Data Collected</h3>
              
              <h4 className="text-lg font-bold mb-2">Personal Data</h4>
              <p className="text-gray-700 leading-relaxed mb-2">While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4 text-gray-700">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Address, State, Province, ZIP/Postal code, City</li>
                <li>Usage Data</li>
              </ul>

              <h4 className="text-lg font-bold mb-2">Usage Data</h4>
              <p className="text-gray-700 leading-relaxed mb-4">Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>

              <h4 className="text-lg font-bold mb-2">Tracking Technologies and Cookies</h4>
              <p className="text-gray-700 leading-relaxed mb-2">We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. The technologies We use may include:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
                <li><strong>Cookies or Browser Cookies.</strong> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent.</li>
                <li><strong>Web Beacons.</strong> Certain sections of our Service and our emails may contain small electronic files known as web beacons.</li>
              </ul>

              <h3 className="text-xl font-bold mb-3 mt-6">Use of Your Personal Data</h3>
              <p className="text-gray-700 leading-relaxed mb-2">The Company may use Personal Data for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
                <li><strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.</li>
                <li><strong>To manage Your Account</strong> to manage Your registration as a user of the Service.</li>
                <li><strong>For the performance of a contract</strong> the development, compliance and undertaking of the purchase contract.</li>
                <li><strong>To contact You</strong> by email, telephone calls, SMS, or other equivalent forms of electronic communication.</li>
                <li><strong>To provide You</strong> with news, special offers, and general information about other goods, services and events.</li>
                <li><strong>To manage Your requests</strong> To attend and manage Your requests to Us.</li>
              </ul>

              <h3 className="text-xl font-bold mb-3 mt-6">Retention of Your Personal Data</h3>
              <p className="text-gray-700 leading-relaxed mb-4">The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy.</p>

              <h3 className="text-xl font-bold mb-3 mt-6">Security of Your Personal Data</h3>
              <p className="text-gray-700 leading-relaxed mb-4">The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Changes to this Privacy Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-2">If you have any questions about this Privacy Policy, You can contact us:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4 text-gray-700">
                <li>By email: info@numberlinetech.com</li>
                <li>By visiting this page on our website: <a href="https://numberlinetech.com/" className="text-[#CF0F47] hover:underline" target="_blank" rel="noopener noreferrer">https://numberlinetech.com/</a></li>
                <li>By phone: +1 248-636-2104</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {showTerms && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-3xl font-bold">Terms of Service</h2>
              <button
                onClick={() => setShowTerms(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close terms of service"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 prose prose-sm max-w-none">
              <p className="text-gray-600 mb-4">Last updated: October 14, 2025</p>
              <p className="text-gray-700 leading-relaxed mb-6">Please read these terms and conditions carefully before using Our Service.</p>
              
              <h2 className="text-2xl font-bold mt-8 mb-4">Interpretation and Definitions</h2>
              <h3 className="text-xl font-bold mb-3">Interpretation</h3>
              <p className="text-gray-700 leading-relaxed mb-4">The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
              
              <h3 className="text-xl font-bold mb-3">Definitions</h3>
              <p className="text-gray-700 leading-relaxed mb-2">For the purposes of these Terms and Conditions:</p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-700">
                <li><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
                <li><strong>Country</strong> refers to: Alaska, United States</li>
                <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to numberlinetech, 7304 DeBarr Rd, Anchorage, AK 99504, United States.</li>
                <li><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
                <li><strong>Service</strong> refers to the Website.</li>
                <li><strong>Terms and Conditions</strong> (also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service.</li>
                <li><strong>Third-party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.</li>
                <li><strong>Website</strong> refers to numberlinetech, accessible from <a href="https://numberlinetech.com/" className="text-[#CF0F47] hover:underline" target="_blank" rel="noopener noreferrer">https://numberlinetech.com/</a></li>
                <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Acknowledgment</h2>
              <p className="text-gray-700 leading-relaxed mb-4">These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>
              <p className="text-gray-700 leading-relaxed mb-4">Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</p>
              <p className="text-gray-700 leading-relaxed mb-4">By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.</p>
              <p className="text-gray-700 leading-relaxed mb-4">You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Links to Other Websites</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.</p>
              <p className="text-gray-700 leading-relaxed mb-4">The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Termination</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.</p>
              <p className="text-gray-700 leading-relaxed mb-4">Upon termination, Your right to use the Service will cease immediately.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.</p>
              <p className="text-gray-700 leading-relaxed mb-4">To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">"AS IS" and "AS AVAILABLE" Disclaimer</h2>
              <p className="text-gray-700 leading-relaxed mb-4">The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company expressly disclaims all warranties, whether express, implied, statutory or otherwise.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Governing Law</h2>
              <p className="text-gray-700 leading-relaxed mb-4">The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Disputes Resolution</h2>
              <p className="text-gray-700 leading-relaxed mb-4">If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Severability and Waiver</h2>
              <h3 className="text-xl font-bold mb-3">Severability</h3>
              <p className="text-gray-700 leading-relaxed mb-4">If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law.</p>
              
              <h3 className="text-xl font-bold mb-3">Waiver</h3>
              <p className="text-gray-700 leading-relaxed mb-4">Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party's ability to exercise such right or require such performance at any time thereafter.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Changes to These Terms and Conditions</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-2">If you have any questions about these Terms and Conditions, You can contact us:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4 text-gray-700">
                <li>By email: info@numberlinetech.com</li>
                <li>By visiting this page on our website: <a href="https://numberlinetech.com/" className="text-[#CF0F47] hover:underline" target="_blank" rel="noopener noreferrer">https://numberlinetech.com/</a></li>
                <li>By phone: +1 248-636-2104</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

Footer.displayName = 'Footer';

export default Footer;

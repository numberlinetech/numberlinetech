import { Check, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function Pricing() {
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

  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'forever',
      description: 'Perfect for small teams getting started',
      features: [
        'Basic queue visualization',
        'Priority recommendations',
        'Up to 100 tests/month',
        '1 project',
        'Email support',
        'Community access',
      ],
      cta: 'Start Free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$99',
      period: 'per month',
      description: 'For growing teams with advanced needs',
      features: [
        'Everything in Starter',
        'Predictive build queue',
        'CI/CD integrations (all platforms)',
        'Unlimited tests',
        'Up to 10 projects',
        'Advanced analytics',
        'Priority support',
        'Custom webhooks',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'For organizations requiring maximum scale',
      features: [
        'Everything in Pro',
        'Unlimited projects',
        'Full test optimization suite',
        'Enterprise-level analytics',
        'Dedicated support team',
        'Custom SLA',
        'On-premise deployment option',
        'Advanced security features',
        'Custom integrations',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="pricing" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5">
        <img
          src="/pricingbg.png"
          alt="Pricing background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-4 px-6 rounded-3xl shadow-3d bg-white/50 backdrop-blur-sm">
            <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src="/pricingbg.png"
                alt="Pricing"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-[1.8rem] sm:text-4xl md:text-5xl font-black">
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your team's needs. All plans include 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`scroll-reveal bg-white rounded-2xl p-8 border transition-all ${
                plan.highlighted
                  ? 'border-[#CF0F47] shadow-3d scale-105 relative'
                  : 'border-gray-200 shadow-3d-hover'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-black text-[#CF0F47]">{plan.price}</span>
                  {plan.period !== 'forever' && plan.period !== 'contact us' && (
                    <span className="text-gray-500 ml-2">/{plan.period}</span>
                  )}
                </div>
                {plan.period === 'forever' && (
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                )}
                {plan.period === 'contact us' && (
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                )}
              </div>

              <button
                onClick={scrollToContact}
                className={`w-full py-4 rounded-lg font-bold transition-all flex items-center justify-center space-x-2 mb-8 ${
                  plan.highlighted
                    ? 'bg-[#CF0F47] text-white hover:bg-[#FF0B55] shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-[#CF0F47] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="scroll-reveal bg-white rounded-2xl shadow-3d p-8 border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 text-center">Compare Plans</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold">Pro</th>
                  <th className="text-center py-4 px-4 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Queue Visualization', starter: true, pro: true, enterprise: true },
                  { feature: 'Priority Recommendations', starter: true, pro: true, enterprise: true },
                  { feature: 'Predictive Build Queue', starter: false, pro: true, enterprise: true },
                  { feature: 'CI/CD Integrations', starter: false, pro: true, enterprise: true },
                  { feature: 'Advanced Analytics', starter: false, pro: true, enterprise: true },
                  { feature: 'Custom Webhooks', starter: false, pro: true, enterprise: true },
                  { feature: 'Tests per Month', starter: '100', pro: 'Unlimited', enterprise: 'Unlimited' },
                  { feature: 'Projects', starter: '1', pro: '10', enterprise: 'Unlimited' },
                  { feature: 'Support', starter: 'Email', pro: 'Priority', enterprise: 'Dedicated' },
                  { feature: 'On-premise Deployment', starter: false, pro: false, enterprise: true },
                  { feature: 'Custom SLA', starter: false, pro: false, enterprise: true },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <Check className="w-5 h-5 text-[#CF0F47] mx-auto" />
                        ) : (
                          <span className="text-gray-300">-</span>
                        )
                      ) : (
                        <span className="text-sm">{row.starter}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <Check className="w-5 h-5 text-[#CF0F47] mx-auto" />
                        ) : (
                          <span className="text-gray-300">-</span>
                        )
                      ) : (
                        <span className="text-sm">{row.pro}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <Check className="w-5 h-5 text-[#CF0F47] mx-auto" />
                        ) : (
                          <span className="text-gray-300">-</span>
                        )
                      ) : (
                        <span className="text-sm">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 text-center scroll-reveal">
          <p className="text-gray-600 mb-4">
            All plans include 14-day free trial. No credit card required.
          </p>
          <p className="text-sm text-gray-500">
            Need a custom solution? <button onClick={scrollToContact} className="text-[#CF0F47] font-semibold hover:text-[#FF0B55]">Contact our sales team</button>
          </p>
        </div>
      </div>
    </section>
  );
}

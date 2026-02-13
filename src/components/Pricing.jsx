import { useEffect, useRef } from 'react';

const plans = [
  {
    name: 'Performance',
    tagline: 'Pay-per-meeting',
    description: 'Perfect for businesses testing the waters with zero risk.',
    features: [
      'Zero upfront retainer',
      'Qualified leads only',
      'Custom CRM integration',
      'Dedicated account manager',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Partner Growth',
    tagline: '35% Per Appointment',
    description: 'Ideal for studios ready to scale. You pay nothing until we bring you a paying client.',
    features: [
      'Zero monthly retainer',
      'Only pay for bookings',
      'Unlimited appointment volume',
      'Full-funnel optimization',
      'No-show protection',
      'Priority support',
    ],
    cta: 'Join Partner Program',
    popular: true,
  },
];

const Pricing = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-flip');
        });
      },
      { threshold: 0.2 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal-flip');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden bg-[#0a0a0f]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-flip opacity-0 text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 font-[Space_Grotesk] text-gradient-accent">
            Plans for Scale
          </h2>
          <p className="text-lg text-[#8899aa]">Flexible options that grow with your business.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto [perspective:2000px]">
          {plans.map((plan, i) => (
            <div key={i} className="reveal-flip opacity-0 h-full" style={{ transitionDelay: `${i * 200}ms` }}>
              <div className={`group relative rounded-2xl p-8 lg:p-10 transition-all duration-700 h-full flex flex-col ${
                plan.popular
                  ? 'border border-[#FB7185]/20 bg-gradient-to-b from-[#111620] to-[#0c1017]'
                  : 'bg-[#111620] border border-[#1e2a3e] hover:border-[#253248]'
              }`}>
                {/* Popular Glows */}
                {plan.popular && (
                  <>
                    <div className="absolute -inset-[1px] rounded-2xl border border-[#FB7185]/20 -z-10" />
                    <div className="absolute inset-0 rounded-2xl opacity-50 pointer-events-none" style={{
                      background: 'radial-gradient(ellipse at 50% -20%, rgba(251,113,133,0.08), transparent 60%)'
                    }} />
                  </>
                )}

                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <div className="relative px-5 py-1.5 bg-[#F43F5E] rounded-full text-xs font-bold text-white shadow-lg shadow-[#F43F5E]/20">
                      <span className="relative">Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="relative mb-8 pt-2">
                  <h3 className="text-2xl font-bold text-white mb-2 font-[Space_Grotesk]">{plan.name}</h3>
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                    plan.popular ? 'bg-[#FB7185]/10 text-[#FB7185]' : 'bg-[#1e2a3e] text-[#8899aa]'
                  }`}>
                    {plan.tagline}
                  </div>
                  <p className="text-sm text-[#8899aa] leading-relaxed">{plan.description}</p>
                </div>

                {/* Features */}
                <ul className="relative space-y-4 mb-10">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 group/item">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        plan.popular ? 'bg-[#FB7185]/10' : 'bg-[#1e2a3e]'
                      }`}>
                        <span className={`material-icons-outlined text-base ${
                          plan.popular ? 'text-[#FB7185]' : 'text-[#8899aa]'
                        }`}>check</span>
                      </div>
                      <span className="text-sm text-[#8899aa] group-hover/item:text-white transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-auto">
                  <a href="#cta" className={`block w-full text-center py-4 px-6 text-sm ${
                    plan.popular ? 'btn-stylish' : 'btn-stylish-outline'
                  }`}>
                    {plan.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
import { useEffect, useRef } from 'react';

const steps = [
  { number: '01', title: 'Deep Discovery', description: 'We analyse your ideal customer profile, market positioning, and growth targets to build a conversion-ready pipeline strategy.', filled: false },
  { number: '02', title: 'Launch Campaigns', description: 'Multi-channel outreach begins: LinkedIn, email sequences, and intent-based targeting to reach decision makers.', filled: false },
  { number: '03', title: 'Appointments Delivered', description: 'Qualified appointments hit your calendar. You close deals — we handle the rest.', filled: true },
];

const Blueprint = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => elements?.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section id="blueprint" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e2a3e] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e2a3e] to-transparent" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal opacity-0 text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 font-[Space_Grotesk] text-gradient-accent">
            The Blueprint
          </h2>
          <p className="text-lg text-[#8899aa]">Three steps to predictable growth.</p>
        </div>

        <div className="relative">
          {steps.map((step, i) => (
            <div key={i} className="reveal opacity-0 flex items-start gap-6 sm:gap-10 mb-16 last:mb-0 group" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="relative w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold font-[Space_Grotesk] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{
                    backgroundColor: step.filled ? '#F43F5E' : 'transparent',
                    border: '2px solid #F43F5E',
                    color: step.filled ? '#fff' : '#FB7185',
                    boxShadow: step.filled ? '0 0 20px rgba(244,63,94,0.3)' : 'none',
                  }}
                >
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-[2px] h-20 bg-gradient-to-b from-[#F43F5E]/30 to-transparent mt-3" />
                )}
              </div>
              <div className="pt-3">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-[Space_Grotesk] group-hover:text-[#FB7185] transition-colors duration-300">{step.title}</h3>
                <p className="text-[#8899aa] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blueprint;

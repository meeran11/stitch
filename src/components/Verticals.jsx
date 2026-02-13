import { useEffect, useRef } from 'react';

const verticals = [
  {
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    icon: 'fitness_center',
    title: 'Gyms & Studios',
    description: 'Scaling boutique fitness and nationwide chains with qualified corporate leads.',
    accentFrom: '#FB7185',
    accentTo: '#E11D48',
    iconBg: 'bg-[#FB7185]/10',
    iconColor: 'text-[#FB7185]',
    glowColor: 'rgba(251, 113, 133, 0.08)',
    borderHover: 'hover:border-[#FB7185]/30',
  },
  {
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
    icon: 'devices',
    title: 'Wellness Tech',
    description: 'SaaS and hardware solutions for the health conscious enterprise market.',
    accentFrom: '#F43F5E',
    accentTo: '#E11D48',
    iconBg: 'bg-[#F43F5E]/10',
    iconColor: 'text-[#F43F5E]',
    glowColor: 'rgba(244, 63, 94, 0.08)',
    borderHover: 'hover:border-[#F43F5E]/30',
  },
  {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    icon: 'apartment',
    title: 'Corporate Health',
    description: 'Connecting wellness providers with HR directors and decision makers.',
    accentFrom: '#E11D48',
    accentTo: '#BE123C',
    iconBg: 'bg-[#E11D48]/10',
    iconColor: 'text-[#E11D48]',
    glowColor: 'rgba(225, 29, 72, 0.08)',
    borderHover: 'hover:border-[#E11D48]/30',
  },
];

const Verticals = () => {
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
    <section id="verticals" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#F43F5E]/[0.03] rounded-full blur-[120px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal opacity-0 text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 font-[Space_Grotesk] text-gradient-accent">
            Targeted Expertise
          </h2>
          <p className="text-lg text-[#8899aa]">Niche focus leads to superior results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {verticals.map((v, i) => (
            <div key={i} className={`reveal opacity-0 group relative bg-[#111620] rounded-2xl border border-[#1e2a3e] overflow-hidden ${v.borderHover} hover:bg-[#161d2b] transition-all duration-500 hover:-translate-y-2`} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, ${v.glowColor}, transparent 70%)` }} />
              <div className="relative w-full h-48 overflow-hidden">
                <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 30%, #111620 100%)` }} />
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ background: `linear-gradient(135deg, ${v.accentFrom}, ${v.accentTo})` }} />
              </div>
              <div className="relative z-10 p-8 lg:p-10 pt-4 lg:pt-4">
                <div className={`w-12 h-12 ${v.iconBg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 -mt-8 border-2 border-[#111620] shadow-lg`}>
                  <span className={`material-icons-outlined text-xl ${v.iconColor}`}>{v.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-[Space_Grotesk]">{v.title}</h3>
                <p className="text-[#8899aa] leading-relaxed">{v.description}</p>
              </div>
              <div className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 z-20" style={{ background: `linear-gradient(to right, ${v.accentFrom}, ${v.accentTo})` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Verticals;

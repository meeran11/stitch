import { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const sectionRef = useRef(null);
  const fullText = 'The B2B Growth Engine for Wellness & Fitness Brands.';
  const [displayedCount, setDisplayedCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => elements?.forEach((el) => observer.unobserve(el));
  }, []);

  // Typing animation — endless loop with 5s pause
  useEffect(() => {
    if (displayedCount < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedCount((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      // Pause 5 seconds, then restart
      const restartTimeout = setTimeout(() => {
        setDisplayedCount(0);
      }, 5000);
      return () => clearTimeout(restartTimeout);
    }
  }, [displayedCount, fullText.length]);

  // Render typed text with highlighted "Wellness & Fitness" portion
  const renderTypedText = () => {
    const typed = fullText.slice(0, displayedCount);
    const highlightStart = fullText.indexOf('Wellness & Fitness');
    const highlightEnd = highlightStart + 'Wellness & Fitness'.length;

    const before = typed.slice(0, Math.min(typed.length, highlightStart));
    const highlighted = typed.slice(highlightStart, Math.min(typed.length, highlightEnd));
    const after = typed.slice(highlightEnd);

    return (
      <>
        {before}
        {highlighted && <span className="text-white font-semibold">{highlighted}</span>}
        {after}
        {showCursor && (
          <span
            className="inline-block w-[2px] h-[1em] bg-[#FB7185] align-middle ml-[2px]"
            style={{ animation: 'blink-cursor 0.7s step-end infinite' }}
          />
        )}
      </>
    );
  };

  const trustedLogos = [
    { name: 'PureGym', icon: 'fitness_center' },
    { name: 'Vitality', icon: 'favorite' },
    { name: 'Gymshark', icon: 'sports_gymnastics' },
    { name: 'Peloton', icon: 'pedal_bike' },
  ];

  return (
    <section ref={sectionRef} className="relative pt-28 sm:pt-32 md:pt-44 pb-6 md:pb-3 overflow-hidden bg-[#0a0a0f]">
      {/* Background Orbs */}
      <div className="absolute top-10 -right-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#FB7185]/[0.06] blur-[120px]" style={{ animation: 'float 8s ease-in-out infinite' }} />
      <div className="absolute -bottom-20 -left-40 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-[#E11D48]/[0.06] blur-[120px]" style={{ animation: 'float 10s ease-in-out infinite reverse' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-[#F43F5E]/[0.03] blur-[100px]" style={{ animation: 'glow-pulse 5s ease-in-out infinite' }} />

      {/* Grid Overlay — covers full section */}
      <div 
        className="absolute inset-0 opacity-[0.35] pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
        }} 
      />

      {/* Main Content */}
      <div className="relative w-full mt-[-3%]">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mb-12 sm:mb-16 md:mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="reveal opacity-0 text-[2.5rem] sm:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.08] mb-5 sm:mb-8 font-[Space_Grotesk]">
              <span className="block text-white mb-1 sm:mb-2">Guaranteed</span>
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #FB7185 0%, #F43F5E 45%, #E11D48 75%, #FB7185 100%)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-x 4s ease infinite',
                }}
              >
                Appointments
              </span>
            </h1>

            <p className="reveal opacity-0 text-base sm:text-xl lg:text-2xl text-[#8899aa] max-w-md sm:max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2 sm:px-0">
              {renderTypedText()}
            </p>

            <div className="reveal opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
              <a href="#cta" className="btn-stylish w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base">
                Get Started
                <span className="material-icons-outlined text-lg sm:text-xl">arrow_forward</span>
              </a>
              <a href="#blueprint" className="btn-stylish-outline w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base">
                <span className="material-icons-outlined text-[#F43F5E]/60 text-lg sm:text-xl">play_circle</span>
                How It Works
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="reveal opacity-0 w-full pt-8 sm:pt-10 border-b pb-6 sm:pb-8 border-[#1e2a3e]/60 mb-8">
        <p className="text-[10px] sm:text-xs font-semibold text-[#556677] uppercase tracking-[0.2em] mb-6 sm:mb-12 text-center px-4">
          Trusted by Industry Leaders
        </p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee py-2 sm:py-4">
            {[...trustedLogos, ...trustedLogos].map((logo, i) => (
              <div key={i} className="flex items-center gap-2.5 sm:gap-4 px-6 sm:px-10 md:px-16 text-[#8899aa] hover:text-white transition-all duration-500 group cursor-default">
                <span className="material-icons-outlined text-2xl sm:text-3xl md:text-4xl opacity-50 group-hover:opacity-100 group-hover:text-[#FB7185] transition-all">
                  {logo.icon}
                </span>
                <span className="text-base sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 2.4, suffix: 'k', label: 'MONTHLY LEADS', decimals: 1 },
  { value: 94, suffix: '%', label: 'SHOW-UP RATE', decimals: 0 },
  { value: 3.5, suffix: 'x', label: 'AVG. ROI', decimals: 1 },
  { value: 22, prefix: '+', suffix: '%', label: 'MOM GROWTH', decimals: 0 },
];

// Helper Component for the Number Counter
const Counter = ({ end, duration = 2000, decimals = 0, shouldStart }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for a "smooth stop" (easeOutQuad)
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      
      const currentCount = easeProgress * end;
      setCount(currentCount);
      countRef.current = currentCount;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [end, duration, shouldStart]);

  return <span>{count.toFixed(decimals)}</span>;
};

const Stats = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full py-16 md:py-24 bg-[#0a0a0f] border-y border-[#1e2a3e]/50 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f5c542]/[0.02] to-transparent pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0 items-center justify-between">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="relative text-center group flex flex-col items-center justify-center"
              style={{
                transitionDelay: `${i * 150}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Vertical Dividers */}
              {i !== stats.length - 1 && (
                <div className="hidden md:block absolute -right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-gradient-to-b from-transparent via-[#1e2a3e] to-transparent" />
              )}

              <div className="relative">
                {/* Glow behind number */}
                <div className="absolute inset-0 blur-3xl bg-[#f5c542]/10 scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative text-4xl sm:text-5xl lg:text-7xl font-bold font-[Space_Grotesk] leading-none mb-4 tracking-tighter">
                  <span className="bg-gradient-to-br from-[#f5c542] via-[#f5c542] to-[#ff8a05] bg-clip-text text-transparent">
                    {stat.prefix}
                    <Counter 
                      end={stat.value} 
                      decimals={stat.decimals} 
                      shouldStart={visible} 
                    />
                    {stat.suffix}
                  </span>
                </div>
              </div>

              <div className="text-[10px] sm:text-xs lg:text-sm font-bold text-[#8899aa] tracking-[0.3em] uppercase opacity-80 group-hover:opacity-100 group-hover:text-[#FB7185] transition-all duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
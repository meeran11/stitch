import { useState, useEffect, useRef } from 'react';

const CTA = () => {
  const sectionRef = useRef(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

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
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate) {
      alert('Please select a preferred date for your call.');
      return;
    }
    alert(`Success! Strategy call requested for ${selectedDate.toDateString()}`);
    setFormData({ name: '', email: '', company: '', message: '' });
    setSelectedDate(null);
  };

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <section id="cta" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden bg-[#0a0a0f]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[#F43F5E]/[0.03] rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <div className="reveal opacity-0 inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#FB7185]/15 bg-[#FB7185]/[0.05] mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FB7185] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FB7185]"></span>
            </span>
            <span className="text-xs font-bold text-[#8899aa] uppercase tracking-[0.15em]">Last few slots for Q3 2024</span>
          </div>
          <h2 className="reveal opacity-0 text-4xl md:text-6xl font-bold text-white tracking-tight font-[Space_Grotesk]">
            Secure Your <span className="text-gradient-accent">Growth Strategy</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Calendar */}
          <div className="reveal opacity-0 lg:col-span-5 w-full">
            <div className="bg-[#111620] border border-[#1e2a3e] rounded-3xl p-6 md:p-8 shadow-2xl relative">
               <label className="block text-xs font-bold text-[#556677] uppercase tracking-wider mb-6">1. Select a Date</label>
               
               <div className="flex items-center justify-between mb-8">
                 <h4 className="text-white font-bold text-lg">Feburary 2026</h4>
                 <div className="flex gap-2">
                   <button className="w-8 h-8 rounded-lg border border-[#1e2a3e] flex items-center justify-center text-[#8899aa] hover:border-[#FB7185]/40 transition-colors">
                     <span className="material-icons-outlined text-sm">chevron_left</span>
                   </button>
                   <button className="w-8 h-8 rounded-lg border border-[#1e2a3e] flex items-center justify-center text-[#8899aa] hover:border-[#FB7185]/40 transition-colors">
                     <span className="material-icons-outlined text-sm">chevron_right</span>
                   </button>
                 </div>
               </div>

               <div className="grid grid-cols-7 gap-2 mb-2">
                 {weekdays.map(day => (
                   <div key={day} className="text-center text-[10px] font-bold text-[#556677] pb-4">{day}</div>
                 ))}
                 {daysInMonth.map(day => {
                   const isSelected = selectedDate?.getDate() === day;
                   const isWeekend = day % 7 === 0 || (day + 1) % 7 === 0;
                   return (
                     <button
                       key={day}
                       onClick={() => setSelectedDate(new Date(2024, 8, day))}
                       disabled={isWeekend}
                       className={`aspect-square rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-center
                         ${isWeekend ? 'text-[#1e2a3e] cursor-not-allowed' : 'text-[#8899aa] hover:bg-[#FB7185]/10 hover:text-[#FB7185]'}
                         ${isSelected ? 'bg-gradient-to-br from-[#FB7185] to-[#E11D48] text-white shadow-lg shadow-[#FB7185]/20 scale-110' : ''}
                       `}
                     >
                       {day}
                     </button>
                   );
                 })}
               </div>
               <p className="mt-6 text-[11px] text-[#556677] italic">* Weekend dates are currently unavailable for strategy calls.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal opacity-0 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block text-xs font-bold text-[#556677] uppercase tracking-wider mb-1">2. Your Details</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                  className="w-full px-5 py-4 bg-[#111620]/50 border border-[#1e2a3e] rounded-2xl text-white placeholder-[#556677] text-sm focus:outline-none focus:border-[#FB7185]/40 focus:ring-4 focus:ring-[#FB7185]/5 transition-all"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Work Email"
                  className="w-full px-5 py-4 bg-[#111620]/50 border border-[#1e2a3e] rounded-2xl text-white placeholder-[#556677] text-sm focus:outline-none focus:border-[#FB7185]/40 focus:ring-4 focus:ring-[#FB7185]/5 transition-all"
                />
              </div>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full px-5 py-4 bg-[#111620]/50 border border-[#1e2a3e] rounded-2xl text-white placeholder-[#556677] text-sm focus:outline-none focus:border-[#FB7185]/40 focus:ring-4 focus:ring-[#FB7185]/5 transition-all"
              />
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe your current bottlenecks..."
                className="w-full px-5 py-4 bg-[#111620]/50 border border-[#1e2a3e] rounded-2xl text-white placeholder-[#556677] text-sm focus:outline-none focus:border-[#FB7185]/40 focus:ring-4 focus:ring-[#FB7185]/5 transition-all resize-none"
              />
              
              <button
                type="submit"
                className="btn-stylish w-full py-5 px-8 text-lg"
              >
                Confirm Booking 
                <span className="material-icons-outlined">calendar_today</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
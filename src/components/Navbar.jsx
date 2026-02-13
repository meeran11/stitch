import { useState, useEffect } from 'react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="text-xl font-bold tracking-tight font-[Space_Grotesk]">
              <span className="text-white">Brit</span>
              <span className="text-[#FB7185]">Talent.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {['Verticals', 'Process', 'Plans', 'Contact'].map((item, i) => (
              <a
                key={i}
                href={`#${['verticals', 'blueprint', 'pricing', 'cta'][i]}`}
                className="relative px-4 py-2 text-sm font-medium text-[#8899aa] hover:text-white transition-colors duration-300 group"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#FB7185] group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#cta" className="btn-stylish text-sm py-2.5 px-6">
              Book a Call
              <span className="material-icons-outlined text-base">arrow_forward</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#8899aa] hover:text-white hover:bg-white/5 transition-all"
            aria-label="Toggle menu"
          >
            <span className="material-icons-outlined text-2xl">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-400 overflow-hidden ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pb-6 pt-2 space-y-1 glass border-t border-[#1e2a3e]">
          {['Verticals', 'Process', 'Plans', 'Contact'].map((item, i) => (
            <a key={i} href={`#${['verticals', 'blueprint', 'pricing', 'cta'][i]}`} onClick={() => setMobileOpen(false)}
              className="block py-3 px-4 rounded-xl text-sm font-medium text-[#8899aa] hover:text-white hover:bg-white/5 transition-all">{item}</a>
          ))}
          <a href="#cta" onClick={() => setMobileOpen(false)} className="btn-stylish block mt-3 text-center py-3 px-4 text-sm w-full">
            Book a Call
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

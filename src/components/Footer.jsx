const Footer = () => {
  return (
    <footer className="relative bg-[#06080d] border-t border-[#1e2a3e]/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#FB7185]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FB7185] to-[#E11D48] flex items-center justify-center group-hover:shadow-lg group-hover:shadow-[#FB7185]/20 transition-shadow duration-300">
                  <span className="text-white font-bold text-sm font-[Space_Grotesk]">B</span>
                </div>
              </div>
              <span className="text-lg font-bold font-[Space_Grotesk]">
                <span className="text-white">Brit</span>
                <span className="text-gradient-accent">Talent</span>
              </span>
            </a>
            <p className="text-sm text-[#556677] leading-relaxed max-w-xs">
              The B2B growth engine powering the next generation of wellness and fitness brands.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-bold text-[#8899aa] uppercase tracking-[0.15em] mb-5">Services</h4>
            <ul className="space-y-3">
              {['Gyms & Studios', 'Wellness Tech', 'Corporate Health'].map((item, i) => (
                <li key={i}>
                  <a href="#verticals" className="text-sm text-[#556677] hover:text-[#FB7185] transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#FB7185] transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#8899aa] uppercase tracking-[0.15em] mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'How It Works', href: '#blueprint' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'Contact', href: '#cta' },
              ].map((item, i) => (
                <li key={i}>
                  <a href={item.href} className="text-sm text-[#556677] hover:text-[#FB7185] transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#FB7185] transition-all duration-300" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#8899aa] uppercase tracking-[0.15em] mb-5">Legal</h4>
            <ul className="space-y-3">
              {['Privacy', 'Terms', 'Cookies'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-[#556677] hover:text-[#FB7185] transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#FB7185] transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1e2a3e]/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#556677]">© 2024 BritTalent. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { icon: 'link', label: 'LinkedIn' },
              { icon: 'mail', label: 'Email' },
              { icon: 'phone', label: 'Phone' },
            ].map((social, i) => (
              <a
                key={i}
                href="#"
                aria-label={social.label}
                className="w-10 h-10 rounded-xl bg-[#111620] border border-[#1e2a3e] flex items-center justify-center text-[#556677] hover:text-[#FB7185] hover:border-[#FB7185]/30 hover:bg-[#FB7185]/5 hover:shadow-lg hover:shadow-[#FB7185]/5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="material-icons-outlined text-lg">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

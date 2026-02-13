const steps = [
  { title: "Targeted Outreach", desc: "We identify high-intent gym-goers and wellness enthusiasts in your local area." },
  { title: "Lead Qualification", desc: "Our team vets every lead. We only book people ready to show up and pay." },
  { title: "Guaranteed Booking", desc: "The appointment appears in your calendar. You only pay when they book." }
];

const Process = () => (
  <section className="py-20 bg-[#0a0a0f] relative">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 font-[Space_Grotesk] text-gradient-accent">
          How It Works
        </h2>
        <p className="text-lg text-[#8899aa]">Simple, transparent, results-driven.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      {steps.map((step, i) => (
        <div key={i} className="relative p-8 rounded-3xl bg-[#111620] border border-[#1e2a3e] group hover:border-[#FB7185]/30 transition-all">
          <div className="text-5xl font-bold text-white/5 absolute top-4 right-6 group-hover:text-[#FB7185]/10 transition-colors">0{i+1}</div>
          <h3 className="text-xl font-bold text-white mb-4 font-[Space_Grotesk]">{step.title}</h3>
          <p className="text-[#8899aa] text-sm leading-relaxed">{step.desc}</p>
        </div>
      ))}
      </div>
    </div>
  </section>
);

export default Process;

import { programs } from "../data/programs";
import { useScrollReveal } from "../hooks/useScrollReveal";

function ProgramIcon({ icon }) {
  const icons = {
    bolt: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    dumbbell: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M6.5 2a1.5 1.5 0 00-1.5 1.5v2H3.5a1.5 1.5 0 000 3H5v7H3.5a1.5 1.5 0 000 3H5v2a1.5 1.5 0 003 0v-2h8v2a1.5 1.5 0 003 0v-2h1.5a1.5 1.5 0 000-3H19V8.5h1.5a1.5 1.5 0 000-3H19v-2a1.5 1.5 0 00-3 0v2H8v-2A1.5 1.5 0 006.5 2zM8 8.5h8v7H8v-7z" />
      </svg>
    ),
    fire: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 23c-4.97 0-8-3.58-8-7.5 0-3.07 2.17-5.82 3.5-7.15.42-.42 1.12-.13 1.1.46-.05 2.08.7 3.82 1.9 4.69.16.12.38.02.38-.18 0-5.09 3.2-9.67 5.62-11.22.4-.26.9.1.8.56-.6 2.7.1 5.64 2.2 7.84 1.5 1.57 2.5 3.67 2.5 5.5C22 19.42 18.97 23 12 23z" />
      </svg>
    ),
    lotus: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C9.5 5.5 8 8.5 8 12c0 2.5 1.5 4.5 4 5v3h-1.5a.5.5 0 000 1h3a.5.5 0 000-1H12v-3c2.5-.5 4-2.5 4-5 0-3.5-1.5-6.5-4-10zm-6 6C4 10 3 12 3 14c0 2.5 2 4.5 4 5.5-.5-1-.8-2.2-.8-3.5 0-2.8.8-5.3 1.8-7.5-.7-.2-1.3-.4-2-.5zm12 0c-.7.1-1.3.3-2 .5 1 2.2 1.8 4.7 1.8 7.5 0 1.3-.3 2.5-.8 3.5 2-1 4-3 4-5.5 0-2-1-4-3-6z" />
      </svg>
    ),
  };
  return icons[icon] || null;
}

function IntensityBars({ level }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-6 h-1.5 transition-all duration-500 ${
            i < level ? "bg-[#c8ff00]" : "bg-white/10"
          }`}
        />
      ))}
    </div>
  );
}

export default function Programs() {
  const headerRef = useScrollReveal();

  return (
    <section id="programs" className="relative py-24 sm:py-32 bg-[#0c0c0c]">
      {/* Angled top */}
      <div className="absolute top-0 left-0 w-full h-24 bg-[#0c0c0c] clip-angle-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="scroll-reveal text-center mb-16 sm:mb-20">
          <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
            What We Offer
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl text-white mt-3">
            OUR PROGRAMS
          </h2>
          <div className="w-16 h-1 bg-[#c8ff00] mx-auto mt-4" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard({ program, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="scroll-reveal group relative bg-white/[0.03] border border-white/5 p-8 hover:border-[#c8ff00]/30 hover:bg-white/[0.05] transition-all duration-500 overflow-hidden"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-[#c8ff00]/10 clip-corner transition-all duration-500 group-hover:w-16 group-hover:h-16 group-hover:bg-[#c8ff00]/20" />

      <div className="text-[#c8ff00] mb-6 group-hover:scale-110 transition-transform duration-300">
        <ProgramIcon icon={program.icon} />
      </div>

      <h3 className="font-heading text-3xl text-white mb-1">
        {program.name}
      </h3>
      <p className="font-body text-xs tracking-wider text-[#c8ff00]/70 uppercase mb-4">
        {program.subtitle}
      </p>
      <p className="font-body text-sm text-gray-400 leading-relaxed mb-6">
        {program.description}
      </p>

      <div>
        <span className="font-body text-[10px] tracking-widest text-gray-500 uppercase">
          Intensity
        </span>
        <IntensityBars level={program.intensity} />
      </div>
    </div>
  );
}

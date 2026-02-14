import { trainers } from "../data/trainers";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Trainers() {
  const headerRef = useScrollReveal();

  return (
    <section id="trainers" className="relative py-24 sm:py-32 bg-[#0c0c0c]">
      <div className="absolute top-0 left-0 w-full h-24 bg-[#0c0c0c] clip-angle-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="scroll-reveal text-center mb-16 sm:mb-20">
          <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
            Learn From The Best
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl text-white mt-3">
            ELITE COACHES
          </h2>
          <div className="w-16 h-1 bg-[#c8ff00] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {trainers.map((trainer, i) => (
            <TrainerCard key={trainer.id} trainer={trainer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainerCard({ trainer, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="scroll-reveal group relative overflow-hidden bg-white/[0.03] border border-white/5 hover:border-[#c8ff00]/30 transition-all duration-500"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Photo placeholder */}
      <div className="relative h-72 sm:h-80 bg-gradient-to-br from-white/5 to-white/[0.02] overflow-hidden">
        {/* Abstract person silhouette */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Head */}
            <div className="w-20 h-20 rounded-full bg-white/10 mx-auto mb-2" />
            {/* Shoulders */}
            <div className="w-40 h-24 bg-white/10 rounded-t-full" />
          </div>
        </div>
        {/* Geometric overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#c8ff00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading text-2xl text-white">{trainer.name}</h3>
          <span className="font-heading text-sm text-[#c8ff00]">
            {trainer.experience}YR
          </span>
        </div>
        <p className="font-body text-xs tracking-widest text-[#c8ff00]/70 uppercase mb-3">
          {trainer.specialty}
        </p>
        <p className="font-body text-sm text-gray-400 leading-relaxed mb-4">
          {trainer.bio}
        </p>
        <div className="flex gap-2">
          {trainer.certifications.map((cert) => (
            <span
              key={cert}
              className="px-2 py-1 bg-white/5 font-body text-[10px] tracking-wider text-gray-500 uppercase"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

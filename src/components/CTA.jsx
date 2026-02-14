import { useScrollReveal } from "../hooks/useScrollReveal";

export default function CTA() {
  const ref = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="cta" className="relative py-24 sm:py-32 bg-[#111111] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#c8ff00]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c8ff00]/5 blur-[150px] rounded-full" />
        {/* Diagonal lines */}
        <div className="absolute inset-0 opacity-[0.02]">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-[#c8ff00]"
              style={{
                width: "200%",
                top: `${i * 10}%`,
                left: "-50%",
                transform: "rotate(-15deg)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className="scroll-reveal relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
          No Commitment Required
        </span>
        <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl text-white mt-4 mb-4">
          YOUR FIRST CLASS
          <br />
          IS <span className="text-[#c8ff00]">FREE</span>
        </h2>
        <p className="font-body text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Walk in, work out, and feel the difference. No strings attached. Just
          results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="group px-10 py-5 bg-[#c8ff00] text-black font-heading text-lg sm:text-xl tracking-wider hover:scale-105 hover:shadow-[0_0_50px_rgba(200,255,0,0.3)] transition-all duration-300">
            <span className="flex items-center justify-center gap-3">
              CLAIM FREE CLASS
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="square" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <button className="px-10 py-5 border border-white/20 text-white font-heading text-lg sm:text-xl tracking-wider hover:border-[#c8ff00] hover:text-[#c8ff00] transition-all duration-300">
            VIEW SCHEDULE
          </button>
        </div>

        <p className="font-body text-xs text-gray-600 mt-8 tracking-wider">
          Available for Austin, TX residents. Valid government ID required.
        </p>
      </div>
    </section>
  );
}

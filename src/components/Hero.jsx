import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Hero() {
  const titleRef = useScrollReveal({ threshold: 0.1 });
  const badgesRef = useScrollReveal({ threshold: 0.2 });

  const stats = [
    { value: "500+", label: "Members" },
    { value: "20+", label: "Classes/Week" },
    { value: "24/7", label: "Open Always" },
  ];

  const handleCTA = (e) => {
    e.preventDefault();
    document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0c0c0c]"
    >
      {/* Geometric background pattern */}
      <div className="absolute inset-0">
        {/* Diagonal lines */}
        <div className="absolute inset-0 opacity-[0.03]">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-white"
              style={{
                width: "150%",
                top: `${i * 5}%`,
                left: "-25%",
                transform: "rotate(-35deg)",
              }}
            />
          ))}
        </div>
        {/* Large geometric shapes */}
        <div className="absolute -top-20 -right-20 w-96 h-96 border border-[#c8ff00]/10 rotate-45" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] border border-[#c8ff00]/5 rotate-12" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-transparent to-[#0c0c0c]" />
        {/* Accent glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#c8ff00]/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
        {/* Pre-heading */}
        <div
          ref={titleRef}
          className="scroll-reveal"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#c8ff00]/30 mb-8">
            <div className="w-2 h-2 bg-[#c8ff00] animate-pulse" />
            <span className="font-body text-xs sm:text-sm tracking-[0.3em] text-[#c8ff00] uppercase">
              Austin's Premier Training Facility
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-heading text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tight text-white mb-6">
            PUSH
            <br />
            <span className="text-stroke">BEYOND</span>
            <br />
            YOUR <span className="text-[#c8ff00]">LIMITS</span>
          </h1>

          <p className="font-body text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Where discipline meets intensity. Join the community that transforms
            bodies and builds champions.
          </p>

          {/* CTA button */}
          <a
            href="#cta"
            onClick={handleCTA}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#c8ff00] text-black font-heading text-lg sm:text-xl tracking-wider hover:scale-105 hover:shadow-[0_0_40px_rgba(200,255,0,0.3)] transition-all duration-300"
          >
            START YOUR JOURNEY
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="square"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>

        {/* Stat badges */}
        <div
          ref={badgesRef}
          className="scroll-reveal mt-20 mb-8 flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 group"
            >
              <span className="font-heading text-3xl sm:text-4xl text-[#c8ff00] group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </span>
              <span className="font-body text-xs sm:text-sm tracking-wider text-gray-500 uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom angle */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#0c0c0c] clip-angle-bottom" />
    </section>
  );
}

import { useCounter } from "../hooks/useCounter";
import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { value: 10000, suffix: "+", label: "Workouts Completed" },
  { value: 95, suffix: "%", label: "Member Retention" },
  { value: 4.9, suffix: "", label: "Average Rating", decimal: true },
];

function StatItem({ stat }) {
  const { count, ref } = useCounter(
    stat.decimal ? stat.value * 10 : stat.value,
    2000
  );

  const display = stat.decimal
    ? (count / 10).toFixed(1)
    : count.toLocaleString();

  return (
    <div ref={ref} className="text-center group">
      <div className="font-heading text-6xl sm:text-7xl lg:text-8xl text-white group-hover:text-[#c8ff00] transition-colors duration-500">
        {display}
        <span className="text-[#c8ff00] group-hover:text-white transition-colors duration-500">
          {stat.suffix}
        </span>
      </div>
      <p className="font-body text-xs sm:text-sm tracking-[0.2em] text-gray-500 uppercase mt-2">
        {stat.label}
      </p>
    </div>
  );
}

export default function Stats() {
  const headerRef = useScrollReveal();

  return (
    <section className="relative py-24 sm:py-32 bg-[#111111] overflow-hidden">
      {/* Background geometric */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#c8ff00]/5 rotate-45" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#c8ff00]/5 rotate-45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="scroll-reveal text-center mb-16 sm:mb-20">
          <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
            The Numbers Speak
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl text-white mt-3">
            REAL RESULTS
          </h2>
          <div className="w-16 h-1 bg-[#c8ff00] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

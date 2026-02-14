import { plans } from "../data/pricing";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Pricing() {
  const headerRef = useScrollReveal();

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-[#111111]">
      <div className="absolute top-0 left-0 w-full h-24 bg-[#111111] clip-angle-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="scroll-reveal text-center mb-16 sm:mb-20">
          <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
            Invest In Yourself
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl text-white mt-3">
            MEMBERSHIP
          </h2>
          <div className="w-16 h-1 bg-[#c8ff00] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`scroll-reveal relative group p-8 transition-all duration-500 ${
        plan.popular
          ? "bg-[#c8ff00] text-black scale-100 md:scale-105 shadow-[0_0_60px_rgba(200,255,0,0.15)]"
          : "bg-white/[0.03] border border-white/5 hover:border-[#c8ff00]/30"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-[#c8ff00] font-heading text-xs tracking-widest">
          MOST POPULAR
        </div>
      )}

      <div className="mb-8">
        <h3
          className={`font-heading text-2xl tracking-wider ${
            plan.popular ? "text-black" : "text-white"
          }`}
        >
          {plan.name}
        </h3>
        <p
          className={`font-body text-sm mt-1 ${
            plan.popular ? "text-black/60" : "text-gray-500"
          }`}
        >
          {plan.description}
        </p>
      </div>

      <div className="flex items-baseline gap-1 mb-8">
        <span
          className={`font-heading text-6xl ${
            plan.popular ? "text-black" : "text-white"
          }`}
        >
          ${plan.price}
        </span>
        <span
          className={`font-body text-sm ${
            plan.popular ? "text-black/60" : "text-gray-500"
          }`}
        >
          /{plan.period}
        </span>
      </div>

      <ul className="space-y-3 mb-10">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <svg
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                plan.popular ? "text-black" : "text-[#c8ff00]"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span
              className={`font-body text-sm ${
                plan.popular ? "text-black/80" : "text-gray-400"
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-4 font-heading text-sm tracking-wider transition-all duration-300 hover:scale-[1.02] ${
          plan.popular
            ? "bg-black text-[#c8ff00] hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]"
            : "bg-[#c8ff00] text-black hover:shadow-[0_0_30px_rgba(200,255,0,0.2)]"
        }`}
      >
        GET STARTED
      </button>
    </div>
  );
}

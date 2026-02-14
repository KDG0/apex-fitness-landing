import { testimonials } from "../data/testimonials";
import { useScrollReveal } from "../hooks/useScrollReveal";

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-[#c8ff00]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const headerRef = useScrollReveal();

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-[#0c0c0c]">
      <div className="absolute top-0 left-0 w-full h-24 bg-[#0c0c0c] clip-angle-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="scroll-reveal text-center mb-16 sm:mb-20">
          <span className="font-body text-xs tracking-[0.3em] text-[#c8ff00] uppercase">
            Success Stories
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl text-white mt-3">
            MEMBER REVIEWS
          </h2>
          <div className="w-16 h-1 bg-[#c8ff00] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="scroll-reveal group relative bg-white/[0.03] border border-white/5 p-8 hover:border-[#c8ff00]/30 transition-all duration-500"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Result badge */}
      <div className="absolute -top-3 right-6 px-3 py-1 bg-[#c8ff00] text-black font-heading text-xs tracking-wider">
        {testimonial.result}
      </div>

      {/* Quote icon */}
      <svg
        className="w-8 h-8 text-[#c8ff00]/20 mb-4"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
      </svg>

      <Stars count={testimonial.rating} />

      <p className="font-body text-sm text-gray-300 leading-relaxed mt-4 mb-6">
        "{testimonial.quote}"
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        {/* Avatar placeholder */}
        <div className="w-10 h-10 bg-gradient-to-br from-[#c8ff00]/20 to-transparent flex items-center justify-center">
          <span className="font-heading text-sm text-[#c8ff00]">
            {testimonial.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
        </div>
        <div>
          <p className="font-heading text-sm text-white">{testimonial.name}</p>
          <p className="font-body text-xs text-gray-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

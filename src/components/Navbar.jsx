import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Programs", href: "#programs" },
    { label: "Pricing", href: "#pricing" },
    { label: "Trainers", href: "#trainers" },
    { label: "Reviews", href: "#testimonials" },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0c0c0c]/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-[#c8ff00] clip-diamond flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <span className="text-black font-black text-xs">A</span>
            </div>
            <span className="font-heading text-2xl sm:text-3xl tracking-wider text-white">
              APEX<span className="text-[#c8ff00]">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-body text-sm tracking-widest uppercase text-gray-400 hover:text-[#c8ff00] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={(e) => handleClick(e, "#cta")}
              className="px-5 py-2.5 bg-[#c8ff00] text-black font-heading text-sm tracking-wider hover:bg-white hover:scale-105 transition-all duration-300"
            >
              JOIN NOW
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                open ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                open ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0c0c0c]/98 backdrop-blur-lg border-t border-white/5 px-4 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="block font-heading text-2xl tracking-wider text-white hover:text-[#c8ff00] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={(e) => handleClick(e, "#cta")}
            className="inline-block mt-2 px-6 py-3 bg-[#c8ff00] text-black font-heading text-lg tracking-wider hover:bg-white transition-all duration-300"
          >
            JOIN NOW
          </a>
        </div>
      </div>
    </nav>
  );
}

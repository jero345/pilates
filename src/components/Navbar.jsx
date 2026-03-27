import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Beneficios", href: "#benefits" },
  { label: "Clases", href: "#classes" },
  { label: "Experiencia", href: "#experience" },
  { label: "Testimonios", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/80 backdrop-blur-md border-b border-beige-200/60 shadow-[0_1px_20px_rgba(0,0,0,0.04)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-18 py-5">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-7 h-7 border border-charcoal-900 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-charcoal-900">
            <div className="w-2 h-2 bg-charcoal-900 rounded-full transition-colors duration-300 group-hover:bg-cream" />
          </div>
          <span className="font-display text-lg font-medium tracking-wide text-charcoal-900">
            Core Studio
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-charcoal-400 hover:text-charcoal-900 transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <a href="#cta" className="btn-primary text-xs py-3 px-6">
            <span>Reserva tu clase</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-charcoal-900"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-cream/95 backdrop-blur-md border-b border-beige-200`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-charcoal-500 hover:text-charcoal-900 transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href="#cta" onClick={() => setOpen(false)} className="btn-primary text-xs py-3 px-6 w-full justify-center">
              <span>Reserva tu clase</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sofía Martínez",
    role: "Diseñadora gráfica · 34 años",
    initials: "SM",
    color: "bg-olive-200 text-olive-700",
    rating: 5,
    text: "Empecé Core Studio sin ninguna experiencia en Pilates y en dos meses transformé completamente mi postura. Mi espalda ya no duele al final del día de trabajo. Es el mejor hábito que he incorporado a mi vida.",
    months: "6 meses",
  },
  {
    id: 2,
    name: "Andrés Puente",
    role: "Arquitecto · 41 años",
    initials: "AP",
    color: "bg-beige-300 text-beige-600",
    rating: 5,
    text: "Como alguien que pasó por una lesión lumbar, el entrenamiento personalizado fue un cambio de vida. Los instructores saben exactamente qué hacer y qué evitar. Volví a correr después de 3 años.",
    months: "1 año",
  },
  {
    id: 3,
    name: "Camila Vega",
    role: "Ejecutiva de marketing · 29 años",
    initials: "CV",
    color: "bg-charcoal-200 text-charcoal-600",
    rating: 5,
    text: "El Pilates Reformer en Core Studio es un nivel por encima de cualquier otro estudio que probé. El ambiente, la música, los instructores. Cada clase es una experiencia. Me desconecto del mundo durante 55 minutos.",
    months: "8 meses",
  },
  {
    id: 4,
    name: "Valentina Torres",
    role: "Médica · 37 años",
    initials: "VT",
    color: "bg-olive-100 text-olive-600",
    rating: 5,
    text: "Como médica soy muy exigente con la calidad del método. En Core Studio cada ejercicio tiene un propósito claro y el conocimiento anatómico de sus instructores es impresionante. Lo recomiendo a todos mis pacientes.",
    months: "3 años",
  },
  {
    id: 5,
    name: "Rodrigo Salas",
    role: "Emprendedor · 45 años",
    initials: "RS",
    color: "bg-beige-200 text-beige-500",
    rating: 5,
    text: "Tenía mucho escepticismo antes de probarlo. Pensaba que Pilates era 'suave'. Hoy es el entrenamiento más inteligente que he hecho en 20 años. Mi rendimiento en todos los aspectos mejoró.",
    months: "14 meses",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-beige-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);

  const go = (dir) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive((prev) =>
        dir === "next"
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 200);
  };

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(() => go("next"), 5000);
    return () => clearInterval(intervalRef.current);
  }, [animating]);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-28 lg:py-36 bg-charcoal-900 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-olive-600/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-beige-500/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-16 lg:mb-20">
          <div>
            <div className="reveal flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-olive-400" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-olive-400">
                Lo que dicen nuestros alumnos
              </span>
            </div>
            <h2
              className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-white"
              style={{ transitionDelay: "0.1s" }}
            >
              Historias reales,
              <br />
              <span className="italic text-beige-300">resultados reales.</span>
            </h2>
          </div>

          {/* Navigation */}
          <div className="reveal flex items-center gap-3" style={{ transitionDelay: "0.2s" }}>
            <button
              onClick={() => go("prev")}
              className="w-12 h-12 rounded-full border border-charcoal-500 flex items-center justify-center text-charcoal-300 hover:border-white hover:text-white transition-all duration-200"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go("next")}
              className="w-12 h-12 rounded-full border border-charcoal-500 flex items-center justify-center text-charcoal-300 hover:border-white hover:text-white transition-all duration-200"
              aria-label="Siguiente"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Main testimonial */}
        <div
          className={`transition-all duration-300 ${
            animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
        >
          <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start">
            {/* Quote */}
            <div>
              <Quote size={40} className="text-olive-500/40 mb-6" />
              <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-white/90 mb-8 text-balance">
                "{t.text}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-sm font-semibold`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-medium text-white text-sm">{t.name}</div>
                  <div className="text-charcoal-300 text-xs mt-0.5">{t.role}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <StarRating count={t.rating} />
                    <span className="text-[10px] text-charcoal-400">
                      {t.months} en Core Studio
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar — other testimonials */}
            <div className="hidden lg:flex flex-col gap-3 w-64">
              {testimonials
                .filter((_, i) => i !== active)
                .slice(0, 3)
                .map((other) => (
                  <button
                    key={other.id}
                    onClick={() => {
                      setAnimating(true);
                      setTimeout(() => {
                        setActive(testimonials.indexOf(other));
                        setAnimating(false);
                      }, 200);
                    }}
                    className="text-left rounded-xl border border-charcoal-700 bg-charcoal-800/40 p-4 hover:border-charcoal-500 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-8 h-8 rounded-full ${other.color} flex items-center justify-center text-[10px] font-semibold flex-shrink-0`}
                      >
                        {other.initials}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-white/70 group-hover:text-white transition-colors duration-200">
                          {other.name}
                        </div>
                        <div className="text-[10px] text-charcoal-400">{other.months}</div>
                      </div>
                    </div>
                    <p className="text-xs text-charcoal-400 line-clamp-2 leading-relaxed">
                      {other.text}
                    </p>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setAnimating(true);
                setTimeout(() => {
                  setActive(i);
                  setAnimating(false);
                }, 200);
              }}
              className={`transition-all duration-300 rounded-full ${
                i === active
                  ? "w-8 h-1.5 bg-olive-400"
                  : "w-1.5 h-1.5 bg-charcoal-600 hover:bg-charcoal-400"
              }`}
              aria-label={`Testimonio ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

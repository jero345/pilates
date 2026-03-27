import { ArrowRight, Sparkles } from "lucide-react";

const perks = [
  "Primera clase de prueba gratis",
  "Sin compromiso de permanencia",
  "Instructores certificados BASI",
  "Grupos reducidos · máx 6 personas",
];

export default function CTAFinal() {
  return (
    <section
      id="cta"
      className="py-28 lg:py-36 bg-cream relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-beige-200/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-olive-100/50 blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(#0A0A0A 1px, transparent 1px), linear-gradient(90deg, #0A0A0A 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
        {/* Eyebrow */}
        <div className="reveal inline-flex items-center gap-2 mb-6">
          <Sparkles size={14} className="text-olive-500" />
          <span className="section-label">Tu momento es ahora</span>
          <Sparkles size={14} className="text-olive-500" />
        </div>

        {/* Headline */}
        <h2
          className="reveal section-title text-center mb-6"
          style={{ transitionDelay: "0.1s" }}
        >
          Empieza hoy tu
          <br />
          <span className="italic text-olive-500">transformación.</span>
        </h2>

        {/* Sub */}
        <p
          className="reveal text-charcoal-400 text-lg leading-relaxed max-w-lg mx-auto mb-12"
          style={{ transitionDelay: "0.2s" }}
        >
          Un solo paso separa quien eres hoy de quien puedes ser. Agenda tu
          primera sesión y descubre por qué cientos de personas eligieron Core
          Studio para cambiar su vida.
        </p>

        {/* CTA button */}
        <div
          className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          style={{ transitionDelay: "0.3s" }}
        >
          <a
            href="mailto:hola@corestudio.com"
            className="btn-primary text-sm py-5 px-10 group"
          >
            <span>Agendar sesión gratuita</span>
            <ArrowRight
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#classes"
            className="btn-outline text-sm py-5 px-10"
          >
            <span>Ver todas las clases</span>
          </a>
        </div>

        {/* Perks */}
        <div
          className="reveal flex flex-wrap items-center justify-center gap-4 lg:gap-8"
          style={{ transitionDelay: "0.4s" }}
        >
          {perks.map((p) => (
            <div key={p} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-olive-500" />
              <span className="text-xs text-charcoal-400 tracking-wide">{p}</span>
            </div>
          ))}
        </div>

        {/* Decorative divider */}
        <div className="mt-16 flex items-center justify-center gap-4 opacity-20">
          <div className="h-px flex-1 max-w-[100px] bg-charcoal-300" />
          <div className="w-2 h-2 rounded-full bg-charcoal-300" />
          <div className="h-px flex-1 max-w-[100px] bg-charcoal-300" />
        </div>
      </div>
    </section>
  );
}

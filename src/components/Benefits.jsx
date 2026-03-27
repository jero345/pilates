import { Activity, Wind, Zap, Brain } from "lucide-react";

const benefits = [
  {
    icon: Activity,
    title: "Mejora tu postura",
    description:
      "Alinea tu columna vertebral y corrige los desequilibrios musculares que acumulas en el día a día. Tu cuerpo en su posición natural.",
    stat: "3 semanas",
    statLabel: "primeros resultados",
    color: "bg-olive-100",
    accent: "text-olive-500",
  },
  {
    icon: Wind,
    title: "Aumenta tu flexibilidad",
    description:
      "Amplía tu rango de movimiento de forma progresiva y segura. Músculos más largos, articulaciones más libres.",
    stat: "40%",
    statLabel: "más flexibilidad",
    color: "bg-beige-100",
    accent: "text-beige-500",
  },
  {
    icon: Zap,
    title: "Fortalece tu core",
    description:
      "Activa los músculos profundos que estabilizan todo tu cuerpo. La base de fuerza que potencia cada movimiento.",
    stat: "360°",
    statLabel: "activación muscular",
    color: "bg-charcoal-100",
    accent: "text-charcoal-400",
  },
  {
    icon: Brain,
    title: "Reduce el estrés",
    description:
      "La conexión mente-cuerpo que propone el Pilates libera tensiones acumuladas y recalibra tu sistema nervioso.",
    stat: "−62%",
    statLabel: "nivel de cortisol",
    color: "bg-olive-100",
    accent: "text-olive-500",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-28 lg:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-xl mb-16 lg:mb-20">
          <div className="reveal flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-olive-500" />
            <span className="section-label">Por qué Core Studio</span>
          </div>
          <h2 className="reveal section-title mb-5" style={{ transitionDelay: "0.1s" }}>
            Cada sesión, un
            <br />
            <span className="italic">paso adelante.</span>
          </h2>
          <p
            className="reveal text-charcoal-400 text-base leading-relaxed"
            style={{ transitionDelay: "0.2s" }}
          >
            El Pilates no es solo un ejercicio físico — es una práctica que
            transforma la relación contigo mismo.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} benefit={b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ benefit, index }) {
  const Icon = benefit.icon;

  return (
    <div
      className="reveal group cursor-default"
      style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
    >
      <div className="h-full rounded-2xl border border-beige-200 bg-white/50 p-7 flex flex-col gap-5 transition-all duration-400 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:border-beige-300">
        {/* Icon */}
        <div
          className={`w-12 h-12 ${benefit.color} rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon size={22} className={benefit.accent} />
        </div>

        {/* Text */}
        <div className="flex-1">
          <h3 className="font-display text-xl font-medium text-charcoal-900 mb-2">
            {benefit.title}
          </h3>
          <p className="text-charcoal-400 text-sm leading-relaxed">
            {benefit.description}
          </p>
        </div>

        {/* Stat */}
        <div className="pt-4 border-t border-beige-100">
          <span className={`font-display text-2xl font-semibold ${benefit.accent}`}>
            {benefit.stat}
          </span>
          <p className="text-xs text-charcoal-300 mt-0.5 tracking-wide">
            {benefit.statLabel}
          </p>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight, Users, User, Star } from "lucide-react";

const classes = [
  {
    id: "01",
    name: "Pilates Reformer",
    level: "Todos los niveles",
    duration: "55 min",
    capacity: "Grupos pequeños · 6 máx.",
    icon: Users,
    description:
      "Trabaja con la máquina reformer para activar músculos profundos con resistencia controlada. La forma más completa de Pilates.",
    features: ["Resistencia ajustable", "Alineación profunda", "Cardio suave"],
    tag: "Más popular",
    tagColor: "bg-olive-500 text-white",
    bg: "bg-charcoal-900",
    textColor: "text-white",
    accentColor: "text-olive-300",
    borderColor: "border-charcoal-600",
  },
  {
    id: "02",
    name: "Pilates Mat",
    level: "Principiantes",
    duration: "50 min",
    capacity: "Hasta 10 personas",
    icon: Users,
    description:
      "La esencia del método Pilates sobre colchoneta. Perfecto para establecer las bases del movimiento consciente.",
    features: ["Sin equipo", "Control postural", "Respiración activa"],
    tag: "Ideal para empezar",
    tagColor: "bg-beige-300 text-charcoal-900",
    bg: "bg-white",
    textColor: "text-charcoal-900",
    accentColor: "text-olive-500",
    borderColor: "border-beige-200",
  },
  {
    id: "03",
    name: "Entrenamiento\nPersonalizado",
    level: "Avanzado / Rehabilitación",
    duration: "60 min",
    capacity: "1 a 1 con instructor",
    icon: User,
    description:
      "Sesiones diseñadas exclusivamente para tus objetivos. Máxima atención, progresión personalizada y resultados acelerados.",
    features: ["Plan a medida", "Seguimiento semanal", "Resultados rápidos"],
    tag: "Premium",
    tagColor: "bg-beige-400 text-charcoal-900",
    bg: "bg-beige-100",
    textColor: "text-charcoal-900",
    accentColor: "text-olive-600",
    borderColor: "border-beige-300",
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-28 lg:py-36 bg-charcoal-100/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-lg">
            <div className="reveal flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-olive-500" />
              <span className="section-label">Nuestras clases</span>
            </div>
            <h2 className="reveal section-title" style={{ transitionDelay: "0.1s" }}>
              Encuentra tu
              <br />
              <span className="italic">práctica ideal.</span>
            </h2>
          </div>
          <p
            className="reveal text-charcoal-400 text-base leading-relaxed max-w-sm lg:text-right"
            style={{ transitionDelay: "0.2s" }}
          >
            Sea cual sea tu nivel o meta, tenemos una modalidad
            diseñada para llevarte al siguiente nivel.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {classes.map((cls, i) => (
            <ClassCard key={cls.id} cls={cls} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClassCard({ cls, index }) {
  const Icon = cls.icon;

  return (
    <div
      className={`reveal group cursor-pointer`}
      style={{ transitionDelay: `${0.1 + index * 0.12}s` }}
    >
      <div
        className={`relative h-full rounded-3xl border ${cls.borderColor} ${cls.bg} p-8 flex flex-col gap-6 transition-all duration-400 hover:shadow-[0_24px_64px_rgba(0,0,0,0.12)] hover:-translate-y-2 overflow-hidden`}
      >
        {/* Background number */}
        <span
          className={`absolute top-4 right-6 font-display text-7xl font-bold opacity-[0.06] ${cls.textColor} select-none`}
        >
          {cls.id}
        </span>

        {/* Tag */}
        <span className={`self-start text-[10px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full ${cls.tagColor}`}>
          {cls.tag}
        </span>

        {/* Name */}
        <div>
          <h3
            className={`font-display text-2xl font-medium leading-snug ${cls.textColor} whitespace-pre-line mb-2`}
          >
            {cls.name}
          </h3>
          <p className={`text-sm opacity-60 ${cls.textColor}`}>{cls.level}</p>
        </div>

        {/* Description */}
        <p className={`text-sm leading-relaxed opacity-70 ${cls.textColor} flex-1`}>
          {cls.description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-2">
          {cls.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <div className={`w-1 h-1 rounded-full ${cls.accentColor} bg-current`} />
              <span className={`text-xs ${cls.textColor} opacity-70`}>{f}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className={`flex items-center justify-between pt-5 border-t ${cls.borderColor}`}>
          <div>
            <div className={`text-xs opacity-50 ${cls.textColor}`}>{cls.duration}</div>
            <div className={`text-xs opacity-50 ${cls.textColor} mt-0.5`}>{cls.capacity}</div>
          </div>
          <div
            className={`w-10 h-10 rounded-full border ${cls.borderColor} flex items-center justify-center transition-all duration-300 group-hover:bg-olive-500 group-hover:border-olive-500`}
          >
            <ArrowRight
              size={14}
              className={`${cls.textColor} transition-colors duration-300 group-hover:text-white`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

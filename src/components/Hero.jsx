import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";

// Premium line-art Pilates figure — standing "open wings" pose
// Double-edge limbs, fashion-illustration proportions, bezier curves throughout
function PilatesFigure() {
  const ink = "#1A1A1A";
  const grn = "#8A9A6B";
  const bei = "#C8B89A";
  return (
    <svg viewBox="0 0 310 415" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">

      {/* ── Orbit rings ── */}
      <circle cx="155" cy="238" r="148" stroke={bei} strokeWidth="0.5" strokeDasharray="3 11" fill="none" opacity="0.35"/>
      <circle cx="155" cy="238" r="108" stroke={grn} strokeWidth="0.4" fill="none" opacity="0.2"/>

      {/* ── Head (slightly oval, fashion proportions) ── */}
      <ellipse cx="155" cy="43" rx="22" ry="27" stroke={ink} strokeWidth="1.8" fill="none"/>
      {/* Hairline hint */}
      <path d="M 136 28 C 142 20 155 17 168 24" stroke={ink} strokeWidth="0.9" fill="none" opacity="0.22" strokeLinecap="round"/>

      {/* ── Neck ── */}
      <path d="M 145 68 C 144 76 144 85 145 94" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M 165 68 C 166 76 166 85 165 94" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Left shoulder slope (neck → shoulder point) ── */}
      <path d="M 145 94 C 130 94 112 98 96 106 C 88 110 82 113 78 115" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Left shoulder front cap (shoulder to armpit) */}
      <path d="M 78 115 C 83 118 90 120 96 121" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Left arm — outer/upper edge (goes up-left ~30°) ── */}
      <path d="M 78 115 C 60 107 42 96 26 82 C 17 74 11 68 9 64" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Left arm — inner/lower edge (slightly below, parallel) */}
      <path d="M 96 121 C 78 116 60 107 44 97 C 34 91 24 88 18 88" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.52"/>
      {/* Left wrist/hand (small oval) */}
      <ellipse cx="12" cy="70" rx="9" ry="13" transform="rotate(38 12 70)" stroke={ink} strokeWidth="1.35" fill="none"/>

      {/* ── Right shoulder slope ── */}
      <path d="M 165 94 C 180 94 198 98 214 106 C 222 110 228 113 232 115" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M 232 115 C 227 118 220 120 214 121" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Right arm — outer/upper edge ── */}
      <path d="M 232 115 C 250 107 268 96 284 82 C 293 74 299 68 301 64" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Right arm — inner/lower edge */}
      <path d="M 214 121 C 232 116 250 107 266 97 C 276 91 286 88 292 88" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.52"/>
      {/* Right wrist/hand */}
      <ellipse cx="298" cy="70" rx="9" ry="13" transform="rotate(-38 298 70)" stroke={ink} strokeWidth="1.35" fill="none"/>

      {/* ── Torso left side ── */}
      <path d="M 96 121 C 86 136 82 160 82 180 C 82 196 88 210 92 222" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* ── Torso right side ── */}
      <path d="M 214 121 C 224 136 228 160 228 180 C 228 196 222 210 218 222" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Chest subtle line ── */}
      <path d="M 90 132 C 112 126 165 126 220 132" stroke={ink} strokeWidth="0.7" fill="none" opacity="0.14" strokeLinecap="round"/>
      {/* ── Waist subtle line ── */}
      <path d="M 82 180 C 110 185 148 187 155 187 C 162 187 200 185 228 180" stroke={ink} strokeWidth="0.7" fill="none" opacity="0.13" strokeLinecap="round"/>

      {/* ── Hip curve ── */}
      <path d="M 92 222 C 110 232 138 238 155 238 C 172 238 200 232 218 222" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Left leg — outer edge ── */}
      <path d="M 100 236 C 92 270 84 304 78 336 C 73 358 70 378 70 400" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Left leg — inner edge */}
      <path d="M 142 238 C 136 272 128 306 122 336 C 116 358 112 378 112 400" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.58"/>

      {/* ── Right leg — outer edge ── */}
      <path d="M 210 236 C 218 270 226 304 232 336 C 237 358 240 378 240 400" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Right leg — inner edge */}
      <path d="M 168 238 C 174 272 182 306 188 336 C 194 358 198 378 198 400" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.58"/>

      {/* ── Left foot ── */}
      <path d="M 70 400 C 62 403 52 404 42 401 C 34 399 30 394 33 389" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M 112 400 C 104 404 94 405 86 402" stroke={ink} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.62"/>

      {/* ── Right foot ── */}
      <path d="M 240 400 C 248 403 258 404 268 401 C 276 399 280 394 277 389" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M 198 400 C 206 404 216 405 224 402" stroke={ink} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.62"/>

      {/* ── Spine hint (dashed) ── */}
      <path d="M 155 94 C 154 130 154 160 154 182" stroke={ink} strokeWidth="0.6" strokeDasharray="2 5" fill="none" opacity="0.13"/>

      {/* ── Accent dots at wrists ── */}
      <circle cx="13" cy="80" r="5" fill={grn} opacity="0.72"/>
      <circle cx="297" cy="80" r="5" fill={grn} opacity="0.72"/>

      {/* ── Floating particles ── */}
      <circle cx="46" cy="30" r="2" fill={bei} opacity="0.48"/>
      <circle cx="264" cy="30" r="2" fill={bei} opacity="0.48"/>
      <circle cx="155" cy="410" r="2.5" fill={grn} opacity="0.38"/>
    </svg>
  );
}

// Floating blob shapes
function FloatingOrb({ className }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    />
  );
}

export default function Hero() {
  const counterRef = useRef(null);

  useEffect(() => {
    // Animate counters
    const counters = counterRef.current?.querySelectorAll("[data-count]");
    if (!counters) return;

    counters.forEach((el) => {
      const target = parseInt(el.dataset.count);
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        el.textContent = Math.floor(current) + (el.dataset.suffix || "");
        if (current >= target) clearInterval(timer);
      }, 24);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <FloatingOrb className="w-[500px] h-[500px] bg-beige-200/40 top-[-100px] right-[-100px] animate-float" />
      <FloatingOrb className="w-[350px] h-[350px] bg-olive-100/50 bottom-[0px] left-[-80px] animate-float-delay" />
      <FloatingOrb className="w-[200px] h-[200px] bg-beige-300/30 top-[30%] left-[10%]" />

      {/* Grid lines background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#0A0A0A 1px, transparent 1px), linear-gradient(90deg, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left — Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Eyebrow */}
            <div
              className="reveal inline-flex items-center gap-3 mb-8"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="h-px w-10 bg-olive-500" />
              <span className="section-label">Pilates & Bienestar Premium</span>
            </div>

            {/* Headline */}
            <h1
              className="reveal font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] text-charcoal-900 mb-6"
              style={{ transitionDelay: "0.2s" }}
            >
              Controla tu
              <br />
              <span className="italic text-olive-500">cuerpo.</span>
              <br />
              Domina tu
              <br />
              energía.
            </h1>

            {/* Subheadline */}
            <p
              className="reveal text-charcoal-400 text-lg leading-relaxed max-w-md mb-10"
              style={{ transitionDelay: "0.35s" }}
            >
              Descubre el poder del movimiento consciente. Un método que une
              fuerza, flexibilidad y equilibrio mental para transformar tu vida
              desde adentro.
            </p>

            {/* CTAs */}
            <div
              className="reveal flex flex-wrap items-center gap-4 mb-14"
              style={{ transitionDelay: "0.45s" }}
            >
              <a href="#cta" className="btn-primary group">
                <span>Reserva tu clase</span>
                <ArrowRight
                  size={16}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-3 text-sm text-charcoal-500 hover:text-charcoal-900 transition-colors duration-200 group"
              >
                <div className="w-10 h-10 rounded-full border border-charcoal-200 flex items-center justify-center group-hover:border-charcoal-400 transition-colors duration-200">
                  <Play size={12} className="ml-0.5" fill="currentColor" />
                </div>
                Ver la experiencia
              </a>
            </div>

            {/* Stats */}
            <div
              ref={counterRef}
              className="reveal flex items-center gap-8 pt-8 border-t border-beige-200"
              style={{ transitionDelay: "0.55s" }}
            >
              {[
                { count: 500, suffix: "+", label: "Alumnos activos" },
                { count: 8, suffix: " años", label: "De experiencia" },
                { count: 98, suffix: "%", label: "Satisfacción" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-medium text-charcoal-900">
                    <span data-count={s.count} data-suffix={s.suffix}>
                      0{s.suffix}
                    </span>
                  </div>
                  <div className="text-xs text-charcoal-300 mt-0.5 tracking-wide">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center">
            {/* Outer ring */}
            <div className="absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full border border-beige-300/50 animate-spin-slow" />
            <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-olive-200/40" />

            {/* Main visual card */}
            <div className="relative glass-card rounded-3xl p-8 w-[260px] md:w-[320px] animate-float">
              <PilatesFigure />

              {/* Floating badge top-right */}
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-olive-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-charcoal-600 whitespace-nowrap">
                  Clase en vivo
                </span>
              </div>

              {/* Floating badge bottom-left */}
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-4 py-3">
                <div className="text-xs text-charcoal-300 mb-0.5">Próxima sesión</div>
                <div className="text-sm font-semibold text-charcoal-900">
                  Hoy · 7:00 AM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <span className="text-[10px] tracking-[0.2em] uppercase text-charcoal-400">
          Scroll
        </span>
        <div className="w-px h-8 bg-charcoal-300" />
      </div>
    </section>
  );
}

import { CheckCircle } from "lucide-react";

const pillars = [
  "Movimiento consciente y preciso",
  "Respiración como herramienta de cambio",
  "Fuerza desde el centro hacia la periferia",
  "Equilibrio entre tensión y liberación",
];

// Premium "Mermaid Stretch" illustration — seated lateral bend, overhead arm arc
// The signature Core Pilates pose: torso arching, one arm sweeping gracefully overhead
function MindBodyIllustration() {
  const ink = "#1A1A1A";
  const grn = "#8A9A6B";
  const bei = "#C8B89A";
  return (
    <svg viewBox="0 0 370 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">

      {/* ── Background energy rings (centered at core) ── */}
      <circle cx="195" cy="285" r="175" stroke={bei} strokeWidth="0.5" strokeDasharray="2 11" fill="none" opacity="0.28"/>
      <circle cx="195" cy="285" r="125" stroke={grn} strokeWidth="0.4" fill="none" opacity="0.18"/>
      <circle cx="195" cy="285" r="78" stroke={bei} strokeWidth="0.4" fill="none" opacity="0.15"/>

      {/* ── Head (tilted right, following the lateral bend) ── */}
      <ellipse cx="252" cy="104" rx="23" ry="27" transform="rotate(10 252 104)" stroke={ink} strokeWidth="1.8" fill="none"/>
      {/* Hairline */}
      <path d="M 234 90 C 240 80 255 76 268 84" stroke={ink} strokeWidth="0.9" fill="none" opacity="0.2" strokeLinecap="round"/>

      {/* ── Neck (angled, following the arch) ── */}
      <path d="M 238 126 C 234 138 230 150 228 162" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M 260 128 C 258 140 256 152 255 164" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* ── Torso — RIGHT side (convex outer arc of the lateral bend) ── */}
      <path d="M 257 168 C 254 194 248 224 240 252 C 233 276 224 296 218 310" stroke={ink} strokeWidth="1.9" fill="none" strokeLinecap="round"/>

      {/* ── Torso — LEFT side (concave inner arc) ── */}
      <path d="M 226 166 C 218 192 210 222 202 250 C 196 274 190 294 186 308" stroke={ink} strokeWidth="1.9" fill="none" strokeLinecap="round"/>

      {/* ── Waist hint ── */}
      <path d="M 224 250 C 232 254 244 254 250 250" stroke={ink} strokeWidth="0.7" fill="none" opacity="0.16" strokeLinecap="round"/>

      {/* ── THE HERO PATH: Right arm sweeping overhead in a grand arc ── */}
      {/* Outer edge of overhead arm */}
      <path d="M 257 168 C 278 150 294 124 295 96 C 296 70 284 48 264 34 C 242 20 212 18 188 28 C 162 40 144 58 132 78 C 122 94 120 108 122 118" stroke={ink} strokeWidth="1.9" fill="none" strokeLinecap="round"/>
      {/* Inner edge of overhead arm (parallel, slightly narrower arc) */}
      <path d="M 260 178 C 282 162 300 136 300 108 C 300 82 288 60 268 44 C 246 30 216 26 192 36 C 166 48 148 66 136 86 C 126 102 124 116 126 126" stroke={ink} strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.5"/>
      {/* Hand at the end of the overhead arm */}
      <ellipse cx="122" cy="119" rx="11" ry="14" transform="rotate(-20 122 119)" stroke={ink} strokeWidth="1.4" fill="none"/>

      {/* ── Left arm (resting, going toward the mat) ── */}
      {/* Outer edge */}
      <path d="M 228 164 C 212 178 192 198 172 222 C 154 244 140 266 130 292" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Inner edge */}
      <path d="M 234 172 C 220 186 200 206 180 230 C 162 252 148 274 138 300" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.5"/>
      {/* Supporting hand on mat */}
      <ellipse cx="128" cy="298" rx="13" ry="8" transform="rotate(12 128 298)" stroke={ink} strokeWidth="1.35" fill="none"/>

      {/* ── Hips ── */}
      <path d="M 183 310 C 196 318 210 320 218 314" stroke={ink} strokeWidth="1.7" fill="none" strokeLinecap="round"/>

      {/* ── Front leg (top layer) — going left along mat ── */}
      <path d="M 184 314 C 162 320 134 328 104 340 C 78 350 56 356 40 358" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M 188 326 C 165 332 136 340 105 352 C 80 362 58 368 42 370" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.55"/>

      {/* ── Back leg (lower layer) — folded behind ── */}
      <path d="M 218 316 C 218 330 214 346 206 364 C 199 380 188 392 176 402" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M 226 318 C 226 334 222 350 214 368 C 206 386 195 398 183 408" stroke={ink} strokeWidth="1.25" fill="none" strokeLinecap="round" opacity="0.55"/>

      {/* ── Front foot ── */}
      <path d="M 40 358 C 32 356 24 352 22 346" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M 42 370 C 32 368 24 364 22 356" stroke={ink} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.6"/>

      {/* ── Back foot ── */}
      <path d="M 176 402 C 168 406 158 406 150 402" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M 183 408 C 175 412 165 412 157 408" stroke={ink} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.6"/>

      {/* ── Mat / ground line ── */}
      <path d="M 22 372 C 80 374 160 374 230 372" stroke={ink} strokeWidth="0.6" fill="none" opacity="0.1" strokeLinecap="round"/>

      {/* ── Accent dots at hand tips & key joints ── */}
      <circle cx="121" cy="121" r="5.5" fill={grn} opacity="0.7"/>
      <circle cx="128" cy="300" r="4.5" fill={bei} opacity="0.72"/>
      <circle cx="22" cy="351" r="3.5" fill={bei} opacity="0.55"/>
      <circle cx="150" cy="404" r="3.5" fill={grn} opacity="0.5"/>

      {/* ── Floating particles ── */}
      <circle cx="48" cy="64" r="2.5" fill={bei} opacity="0.45"/>
      <circle cx="328" cy="96" r="2" fill={grn} opacity="0.4"/>
      <circle cx="310" cy="188" r="1.8" fill={bei} opacity="0.35"/>
      <circle cx="58" cy="265" r="2" fill={grn} opacity="0.32"/>
      <circle cx="340" cy="340" r="1.5" fill={bei} opacity="0.3"/>
    </svg>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 lg:py-36 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Illustration */}
          <div className="reveal-left relative flex items-center justify-center">
            {/* Outer decorative frame */}
            <div className="absolute inset-0 m-8 rounded-3xl border border-beige-200/60" />

            {/* Background fill */}
            <div className="relative w-full max-w-[440px] mx-auto aspect-[4/5] bg-gradient-to-br from-beige-100 to-olive-100/30 rounded-3xl overflow-hidden">
              {/* Abstract shapes */}
              <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-beige-300/30 blur-2xl" />
              <div className="absolute bottom-12 right-8 w-32 h-32 rounded-full bg-olive-200/30 blur-3xl" />

              {/* Illustration */}
              <div className="relative z-10 p-8 h-full">
                <MindBodyIllustration />
              </div>

              {/* Quote overlay */}
              <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4">
                <p className="font-display italic text-base text-charcoal-700 leading-snug">
                  "En 6 semanas sentí un cambio que otros métodos no lograron
                  en años."
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-6 h-6 rounded-full bg-olive-200 flex items-center justify-center text-[10px] font-medium text-olive-700">
                    M
                  </div>
                  <span className="text-xs text-charcoal-400">
                    María G. · Alumni Core Studio
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Content */}
          <div className="flex flex-col">
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-olive-500" />
              <span className="section-label">La filosofía Core</span>
            </div>

            <h2
              className="reveal section-title mb-6"
              style={{ transitionDelay: "0.1s" }}
            >
              No es solo
              <br />
              ejercicio, es
              <br />
              <span className="italic text-olive-500">conexión</span>
              <br />
              mente-cuerpo.
            </h2>

            <p
              className="reveal text-charcoal-400 text-base leading-relaxed mb-8"
              style={{ transitionDelay: "0.2s" }}
            >
              El método Pilates trabaja desde las capas más profundas del
              movimiento. Cada respiración, cada contracción, cada pausa —
              tiene un propósito. No entrenas para cansarte, entrenas para
              transformar tu relación con tu cuerpo.
            </p>

            <p
              className="reveal text-charcoal-400 text-base leading-relaxed mb-10"
              style={{ transitionDelay: "0.25s" }}
            >
              En Core Studio, cada instructor es guía y cada alumno es
              protagonista de su propia evolución física y mental.
            </p>

            {/* Pillars */}
            <ul className="flex flex-col gap-4 mb-10">
              {pillars.map((p, i) => (
                <li
                  key={p}
                  className="reveal flex items-start gap-3"
                  style={{ transitionDelay: `${0.3 + i * 0.08}s` }}
                >
                  <CheckCircle
                    size={18}
                    className="text-olive-500 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-charcoal-500 text-sm">{p}</span>
                </li>
              ))}
            </ul>

            {/* Numbers */}
            <div
              className="reveal grid grid-cols-2 gap-5"
              style={{ transitionDelay: "0.55s" }}
            >
              {[
                { value: "12+", label: "Instructores certificados" },
                { value: "4.9★", label: "Valoración promedio" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-beige-200 bg-white/40 p-5"
                >
                  <div className="font-display text-3xl font-medium text-charcoal-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-charcoal-300 tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

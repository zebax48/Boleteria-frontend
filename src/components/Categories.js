import Reveal from "./Reveal";

const cats = [
  { label: "Conciertos", count: "320+ eventos", emoji: "🎤" },
  { label: "Festivales", count: "48 festivales", emoji: "🎪" },
  { label: "Deportes", count: "120+ partidos", emoji: "⚽" },
  { label: "Teatro", count: "80+ obras", emoji: "🎭" },
  { label: "Familia", count: "60+ shows", emoji: "🎠" },
  { label: "Experiencias VIP", count: "All Access", emoji: "★" },
];

export default function Categories() {
  return (
    <section id="categorias" className="relative py-28 px-6 lg:px-10 bg-gradient-to-b from-black via-[#120606] to-black overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] rounded-full blur-3xl opacity-25"
           style={{ background: "radial-gradient(circle, #e85002 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto relative">
        <Reveal className="text-center mb-16">
          <p className="text-bb-orange text-xs tracking-[0.3em] uppercase mb-3">
            Categorías
          </p>
          <h2 className="bb-display text-5xl md:text-7xl uppercase">
            Vive cada <span className="bb-gradient-text">momento</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cats.map((c, i) => (
            <Reveal
              key={c.label}
              delay={(i % 4) + 1}
              className="bb-card group relative rounded-2xl border border-bb-border bg-bb-surface hover:bg-bb-surface-2 p-6 text-center cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-bb-orange"
            >
              <div className="text-4xl mb-3 transition-transform duration-500 group-hover:scale-125">
                {c.emoji}
              </div>
              <p className="bb-display text-lg uppercase">{c.label}</p>
              <p className="text-xs text-bb-muted mt-1">{c.count}</p>
              <div className="mt-4 inline-flex items-center text-bb-orange text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Explorar
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

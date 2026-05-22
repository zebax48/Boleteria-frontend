import Image from "next/image";
import Reveal from "./Reveal";

export default function AppSection() {
  return (
    <section id="app" className="relative py-28 px-6 lg:px-10 overflow-hidden">
      <div className="absolute inset-0 -z-10 bb-noise">
        <div className="absolute inset-0 bb-gradient-bg opacity-30" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-bb-orange mb-3">
              La Boletería App
            </p>
            <h2 className="bb-display text-5xl md:text-7xl uppercase">
              All access<br />
              <span className="bb-gradient-text">in your pocket</span>
            </h2>
          </Reveal>

          <Reveal delay={1}>
            <p className="mt-6 max-w-xl text-bb-muted text-lg leading-relaxed">
              Descubre eventos, compra boletas y guarda tu acceso digital.
              Tu próximo show te espera — sin filas, sin estrés, todo en un toque.
            </p>
          </Reveal>

          <Reveal delay={2} className="mt-10 flex flex-wrap gap-4">
            <a href="#" className="bb-btn bb-btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 12.04c-.03-2.79 2.28-4.13 2.39-4.2-1.31-1.91-3.34-2.17-4.06-2.2-1.73-.17-3.37 1.02-4.25 1.02-.87 0-2.22-.99-3.65-.96-1.88.03-3.61 1.09-4.57 2.77-1.95 3.38-.5 8.39 1.4 11.13.92 1.34 2.02 2.85 3.46 2.79 1.39-.06 1.92-.9 3.6-.9 1.67 0 2.15.9 3.62.87 1.5-.02 2.44-1.36 3.36-2.71 1.05-1.55 1.49-3.06 1.51-3.13-.03-.01-2.89-1.11-2.91-4.48zM14.42 4.05c.77-.94 1.29-2.24 1.14-3.54-1.11.04-2.45.74-3.24 1.66-.71.82-1.34 2.13-1.17 3.4 1.23.1 2.5-.62 3.27-1.52z"/></svg>
              App Store
            </a>
            <a href="#" className="bb-btn bb-btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 1.4c-.4.4-.6 1-.6 1.7v17.8c0 .7.2 1.3.6 1.7l.1.1L13.5 13v-.2L3.7 1.3l-.1.1zM17 16.3l-3.3-3.3v-.2L17 9.5l.1.1 3.9 2.2c1.1.6 1.1 1.6 0 2.3L17 16.3zm-2.4-2.4L4.7 23.6c.4.3 1 .3 1.7-.1l11.5-6.5-3.3-3.1zM4.7.4l9.9 9.5 3.3-3.1L6.4.5c-.3-.2-.6-.3-.9-.3-.3.1-.6.1-.8.2z"/></svg>
              Google Play
            </a>
          </Reveal>

          <Reveal delay={3} className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "4.9★", v: "App Store" },
              { k: "1M+", v: "Descargas" },
              { k: "24/7", v: "Soporte" },
            ].map((s) => (
              <div key={s.v} className="border-l border-bb-border pl-3">
                <p className="bb-display text-2xl text-white">{s.k}</p>
                <p className="text-xs text-bb-muted uppercase tracking-wider mt-1">{s.v}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Phones */}
        <Reveal delay={1} className="lg:col-span-5 relative h-[560px]">
          {/* back phone */}
          <PhoneMock
            className="absolute right-0 top-6 w-[230px] rotate-[8deg]"
            accent="dark"
          />
          {/* front phone */}
          <PhoneMock
            className="absolute left-0 top-0 w-[260px] -rotate-[6deg]"
            accent="orange"
            featured
          />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-bb-orange/40 blur-3xl rounded-full" />
        </Reveal>
      </div>
    </section>
  );
}

function PhoneMock({ className = "", accent = "dark", featured = false }) {
  return (
    <div
      className={`${className} aspect-[9/19] rounded-[2.5rem] border-[6px] border-bb-surface-2 bg-black shadow-2xl overflow-hidden relative`}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-bb-border" />
      <div className="absolute inset-0 p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between px-2 pt-4 text-[10px] text-bb-muted">
          <span>9:41</span>
          <span>Buenos días 👋</span>
        </div>

        {/* Hero card */}
        <div
          className={`rounded-2xl p-4 flex flex-col gap-2 relative overflow-hidden ${
            accent === "orange"
              ? "bg-gradient-to-br from-bb-orange to-bb-orange-2"
              : "bg-bb-surface border border-bb-border"
          }`}
        >
          <p className="text-[9px] tracking-widest uppercase text-white/80">★ Destacado</p>
          <p className="bb-display text-white text-sm leading-tight">Maluma · El Papi Tour</p>
          <p className="text-[10px] text-white/70">14 JUN · Atanasio</p>
          <p className="bb-display text-white text-base mt-1">$180.000</p>
          {featured && (
            <span className="absolute top-2 right-2 text-[8px] bg-black/40 text-white px-2 py-0.5 rounded-full">
              VIP
            </span>
          )}
        </div>

        {/* List */}
        <div className="flex-1 flex flex-col gap-2 mt-1">
          {[
            ["J Balvin", "20 JUN", "$220k"],
            ["Feid", "05 JUL", "$150k"],
            ["Bad Bunny", "19 JUL", "$350k"],
          ].map(([n, d, p]) => (
            <div
              key={n}
              className="flex items-center justify-between p-2.5 rounded-xl bg-bb-surface border border-bb-border"
            >
              <div>
                <p className="text-white text-[11px] font-semibold">{n}</p>
                <p className="text-[9px] text-bb-muted">{d}</p>
              </div>
              <span className="text-bb-orange text-[10px] font-semibold">{p}</span>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <button className="mt-1 text-[10px] py-2 rounded-full bg-bb-orange text-white font-bold">
          Comprar boleta →
        </button>
      </div>
    </div>
  );
}

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden min-h-[100vh] flex items-center bb-noise"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-[55vw] h-[55vw] rounded-full blur-3xl opacity-60 bb-float"
             style={{ background: "radial-gradient(circle, #e85002 0%, transparent 60%)" }} />
        <div className="absolute top-1/3 -right-40 w-[50vw] h-[50vw] rounded-full blur-3xl opacity-50 bb-float"
             style={{ background: "radial-gradient(circle, #c10801 0%, transparent 60%)", animationDelay: "-6s" }} />
        <div className="absolute bottom-0 left-1/3 w-[40vw] h-[40vw] rounded-full blur-3xl opacity-30 bb-float"
             style={{ background: "radial-gradient(circle, #f9f9f9 0%, transparent 70%)", animationDelay: "-10s" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,0,0,0)_0%,_rgba(0,0,0,0.7)_60%,_#0a0a0a_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-10 pt-32 pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 bb-fade min-w-0 overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-bb-border bg-white/5 backdrop-blur text-xs uppercase tracking-[0.2em] text-bb-muted mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-bb-orange opacity-75"
                    style={{ animation: "bb-pulse-ring 1.6s ease-out infinite" }} />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bb-orange" />
            </span>
            Live events · 2026
          </div>

          <h1 className="bb-display text-[clamp(2.4rem,4.8vw,5rem)] uppercase">
            Tus eventos, <br />
            <span className="bb-gradient-text">tu experiencia</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-bb-muted leading-relaxed">
            Descubre conciertos, festivales y experiencias en vivo.
            Compra tus boletas de forma segura y vive la energía desde
            el mejor lugar. <span className="text-white font-semibold">The show must go on.</span>
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#eventos" className="bb-btn bb-btn-primary">
              Explorar eventos
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#app" className="bb-btn bb-btn-ghost">
              Descargar la app
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "+2M", v: "Boletas vendidas" },
              { k: "+500", v: "Eventos al año" },
              { k: "+30", v: "Ciudades" },
            ].map((s) => (
              <div key={s.v} className="border-l border-bb-border pl-4">
                <dt className="bb-display text-3xl text-white">{s.k}</dt>
                <dd className="text-xs text-bb-muted mt-1 uppercase tracking-wider">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Floating ticket card */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md aspect-[3/4] bb-fade">
            <div className="absolute -inset-8 rounded-[2rem] bb-gradient-bg opacity-40 blur-2xl" />
            <div className="relative h-full rounded-[1.5rem] border border-bb-border bg-gradient-to-b from-bb-surface to-black p-6 flex flex-col justify-between shadow-2xl overflow-hidden"
                 style={{ transform: "rotate(-3deg)" }}>
              <div
                className="absolute inset-0 opacity-30 bb-gradient-bg pointer-events-none"
                style={{ mixBlendMode: "overlay" }}
              />
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-2">
                  <Image src="/isotipo-b.png" alt="B" width={42} height={50} />
                  <div className="leading-tight">
                    <p className="text-[10px] tracking-[0.2em] text-bb-muted">LA BOLETERÍA</p>
                    <p className="text-xs text-white font-semibold">LIVE MUSIC EVENT</p>
                  </div>
                </div>
                <span className="text-[10px] tracking-[0.2em] text-bb-orange border border-bb-orange/40 rounded px-2 py-0.5">
                  VIP
                </span>
              </div>

              <div className="relative">
                <p className="text-xs text-bb-muted tracking-widest">FEATURED · TONIGHT</p>
                <h3 className="bb-display text-4xl mt-2 text-white">EXPERIENCE<br />BEYOND SOUND</h3>
              </div>

              <div className="relative grid grid-cols-4 gap-2 text-[10px] uppercase tracking-wider">
                <div>
                  <p className="text-bb-muted">Fecha</p>
                  <p className="text-white font-semibold">14.06.26</p>
                </div>
                <div>
                  <p className="text-bb-muted">Hora</p>
                  <p className="text-white font-semibold">20:30</p>
                </div>
                <div>
                  <p className="text-bb-muted">Zona</p>
                  <p className="text-white font-semibold">VIP</p>
                </div>
                <div>
                  <p className="text-bb-muted">Asiento</p>
                  <p className="text-white font-semibold">B07</p>
                </div>
              </div>

              {/* Barcode */}
              <div className="relative flex gap-[2px] h-10">
                {Array.from({ length: 42 }).map((_, i) => (
                  <span
                    key={i}
                    className="bg-white/90 rounded-sm"
                    style={{ width: `${(i % 4) + 1}px`, height: "100%" }}
                  />
                ))}
              </div>
            </div>

            {/* Glow ring */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-bb-orange/30 blur-2xl rounded-full" />
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 inset-x-0 border-y border-bb-border bg-black/60 backdrop-blur py-3 overflow-hidden bb-marquee-mask">
        <div className="flex w-max bb-marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-12 px-6 bb-display text-2xl text-white/80">
              {[
                "LIVE MUSIC",
                "FESTIVALES",
                "DEPORTES",
                "TEATRO",
                "EXPERIENCE BEYOND SOUND",
                "ALL ACCESS",
                "THE SHOW MUST GO ON",
                "LA BOLETERÍA",
              ].map((w, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-12">
                  <span>{w}</span>
                  <span className="text-bb-orange">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

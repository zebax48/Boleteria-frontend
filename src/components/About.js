import Image from "next/image";
import Reveal from "./Reveal";

const features = [
  {
    title: "Compra segura",
    text: "Pagos protegidos y boletas digitales con tecnología antifraude.",
    icon: (
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
    ),
  },
  {
    title: "Experiencia premium",
    text: "Zonas VIP, accesos exclusivos y experiencias diseñadas para fans.",
    icon: <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />,
  },
  {
    title: "Entrada digital",
    text: "Tu boleta siempre contigo. QR único, validación instantánea.",
    icon: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM18 17h2v3h-3v-2h1z" />,
  },
  {
    title: "Eventos en vivo",
    text: "Conciertos, festivales y experiencias en las mejores ciudades.",
    icon: <path d="M3 12c4-9 14-9 18 0M3 12c4 9 14 9 18 0M3 12h18" />,
  },
];

export default function About() {
  return (
    <section id="experiencia" className="relative py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal className="relative">
          <div className="absolute -inset-6 rounded-3xl bb-gradient-bg opacity-30 blur-2xl" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-bb-border bg-black">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/brand/concert.png'), linear-gradient(135deg, #c10801, #000)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-xs tracking-[0.25em] uppercase text-bb-orange mb-3">
                Experience beyond sound
              </p>
              <h3 className="bb-display text-4xl md:text-5xl uppercase">
                I'm on the<br />guest list<span className="text-bb-orange">.</span>
              </h3>
              <p className="text-bb-muted mt-3 text-sm">*Probably</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-bb-orange text-xs tracking-[0.3em] uppercase mb-3">
              ¿Por qué La Boletería?
            </p>
            <h2 className="bb-display text-5xl md:text-6xl uppercase">
              Más que <br />una <span className="bb-gradient-text">boleta</span>
            </h2>
            <p className="mt-6 max-w-lg text-bb-muted leading-relaxed">
              Inspirada en la energía de los conciertos, la cultura urbana y las experiencias premium,
              nuestra plataforma combina minimalismo, contraste y tecnología
              para transformar el acceso a los eventos en vivo.
            </p>
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <Reveal
                key={f.title}
                delay={(i % 4) + 1}
                className="bb-card group rounded-2xl border border-bb-border bg-bb-surface p-6 hover:border-bb-orange/60 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-bb-orange/15 border border-bb-orange/30 flex items-center justify-center text-bb-orange mb-4 group-hover:scale-110 transition-transform">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {f.icon}
                  </svg>
                </div>
                <h4 className="bb-display text-lg uppercase">{f.title}</h4>
                <p className="text-sm text-bb-muted mt-2 leading-relaxed">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

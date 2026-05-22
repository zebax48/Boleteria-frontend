import Reveal from "./Reveal";

const events = [
  {
    title: "Maluma · El Papi Tour",
    date: "14 JUN 2026",
    venue: "Estadio Atanasio · Medellín",
    price: "$180.000",
    tag: "DESTACADO",
    img: "/events/event-1.avif",
  },
  {
    title: "J Balvin · José Tour",
    date: "20 JUN 2026",
    venue: "Movistar Arena · Bogotá",
    price: "$220.000",
    tag: "NUEVO",
    img: "/events/event-2.webp",
  },
  {
    title: "Feid · Feliz Cumpleaños",
    date: "05 JUL 2026",
    venue: "Plaza Mayor · Medellín",
    price: "$150.000",
    tag: "LIMITADO",
    img: "/events/event-3.jpeg",
  },
  {
    title: "Bad Bunny · World Tour",
    date: "19 JUL 2026",
    venue: "El Campín · Bogotá",
    price: "$350.000",
    tag: "VIP",
    img: "/events/event-4.avif",
  },
];

function EventCard({ event, i }) {
  return (
    <Reveal
      delay={(i % 4) + 1}
      className="bb-card group relative rounded-2xl overflow-hidden border border-bb-border bg-bb-surface hover:border-bb-orange/60 transition-colors duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {/* Imagen — el usuario debe colocar /public/events/event-X.jpg */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-out group-hover:scale-110"
          style={{
            backgroundImage: `url('${event.img}'), linear-gradient(135deg, #c10801, #000)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-bb-orange text-white px-2.5 py-1 rounded">
          {event.tag}
        </span>

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <p className="text-[11px] tracking-[0.2em] uppercase text-bb-orange mb-1">
            {event.date}
          </p>
          <h3 className="bb-display text-2xl text-white leading-tight">
            {event.title}
          </h3>
          <p className="text-sm text-bb-muted mt-1">{event.venue}</p>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 py-4 bg-black/50">
        <div>
          <p className="text-[10px] tracking-widest uppercase text-bb-muted">Desde</p>
          <p className="bb-display text-lg text-white">{event.price}</p>
        </div>
        <a
          href="#"
          className="bb-btn bb-btn-primary text-xs py-2.5 px-4"
        >
          Comprar
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </Reveal>
  );
}

export default function FeaturedEvents() {
  return (
    <section id="eventos" className="relative py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-bb-orange text-xs tracking-[0.3em] uppercase mb-3">
              Próximos eventos
            </p>
            <h2 className="bb-display text-5xl md:text-7xl uppercase max-w-2xl">
              The show <br />
              <span className="text-bb-orange">must go on</span>
            </h2>
          </div>
          <p className="max-w-md text-bb-muted leading-relaxed">
            Tu próximo show está a un clic. Descubre los mejores eventos en vivo,
            compra tus boletas de forma segura y vive la experiencia desde el mejor lugar.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((e, i) => (
            <EventCard key={e.title} event={e} i={i} />
          ))}
        </div>

        <Reveal delay={2} className="mt-12 flex justify-center">
          <a href="#" className="bb-btn bb-btn-ghost">
            Ver todos los eventos
          </a>
        </Reveal>
      </div>
    </section>
  );
}

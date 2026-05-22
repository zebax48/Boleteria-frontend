import Image from "next/image";

const socialLinks = [
  {
    label: "Instagram",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.95a8.16 8.16 0 0 0 4.77 1.52V7.01a4.85 4.85 0 0 1-1-.32z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const cols = [
    {
      title: "Eventos",
      links: ["Conciertos", "Festivales", "Deportes", "Teatro", "Familia"],
    },
    {
      title: "Empresa",
      links: ["Sobre nosotros", "Carreras", "Prensa", "Contacto"],
    },
    {
      title: "Ayuda",
      links: ["Centro de soporte", "Reembolsos", "Métodos de pago", "Términos"],
    },
  ];

  return (
    <footer className="relative border-t border-bb-border bg-black pt-20 pb-10 px-6 lg:px-10 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 bb-display text-[28vw] leading-none text-white/[0.03] pointer-events-none select-none">
        LA BOLETERÍA
      </div>

      <div className="max-w-7xl mx-auto relative grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <Image src="/isotipo-b.png" alt="La Boletería" width={42} height={50} />
            <span className="bb-display text-xl">LA BOLETERÍA</span>
          </div>
          <p className="text-bb-muted max-w-sm">
            Tus eventos, tu experiencia. La nueva forma de vivir el acceso a
            conciertos, festivales y experiencias en vivo.
          </p>

          <div className="flex gap-3 mt-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-bb-border flex items-center justify-center text-bb-muted hover:bg-bb-orange hover:text-white hover:border-bb-orange transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h5 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {c.title}
            </h5>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-bb-muted hover:text-bb-orange text-sm transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative mt-16 pt-8 border-t border-bb-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-bb-muted">
        <p>© {new Date().getFullYear()} La Boletería · Todos los derechos reservados.</p>
        <p className="tracking-[0.2em] uppercase">Experience beyond sound ★</p>
      </div>
    </footer>
  );
}

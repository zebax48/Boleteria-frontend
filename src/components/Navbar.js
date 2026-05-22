"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { href: "#eventos", label: "Eventos" },
  { href: "#categorias", label: "Categorías" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#app", label: "App" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-black/70 border-b border-bb-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-16 lg:h-20">
        <a href="#top" className="flex items-center gap-2 group">
          <Image
            src="/isotipo-b.png"
            alt="La Boletería"
            width={36}
            height={42}
            className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110"
            priority
          />
          <span className="bb-display text-lg tracking-tight hidden sm:block">
            LA BOLETERÍA
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-bb-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative py-1 hover:text-white transition-colors duration-300
                           after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px]
                           after:w-0 hover:after:w-full after:bg-bb-orange after:transition-all after:duration-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#login" className="hidden sm:inline text-sm text-bb-muted hover:text-white transition-colors">
            Ingresar
          </a>
          <a href="#eventos" className="bb-btn bb-btn-primary text-sm">
            Comprar boletas
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-md border border-bb-border"
          >
            <span className="block w-5 h-[2px] bg-white mb-1"></span>
            <span className="block w-5 h-[2px] bg-white mb-1"></span>
            <span className="block w-5 h-[2px] bg-white"></span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-black/95 border-t border-bb-border px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-bb-muted hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

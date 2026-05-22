"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative py-24 px-6 lg:px-10">
      <Reveal className="max-w-5xl mx-auto rounded-3xl border border-bb-border bg-gradient-to-br from-bb-surface to-black p-10 md:p-16 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-50 bb-float"
             style={{ background: "radial-gradient(circle, #e85002 0%, transparent 60%)" }} />

        <p className="text-xs tracking-[0.3em] uppercase text-bb-orange mb-3 relative">
          The guest list
        </p>
        <h3 className="bb-display text-4xl md:text-6xl uppercase relative max-w-2xl">
          No te pierdas <br /> ni un <span className="bb-gradient-text">show</span>
        </h3>
        <p className="text-bb-muted mt-5 max-w-lg relative">
          Suscríbete y recibe primero las preventas, lanzamientos y experiencias VIP.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl relative"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            className="flex-1 px-5 py-3.5 rounded-full bg-black border border-bb-border focus:border-bb-orange outline-none transition-colors"
          />
          <button type="submit" className="bb-btn bb-btn-primary">
            {sent ? "¡Listo! ★" : "Unirme"}
          </button>
        </form>
      </Reveal>
    </section>
  );
}

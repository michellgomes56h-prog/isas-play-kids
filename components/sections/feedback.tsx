"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
type Review = { author: string; text: string; rating?: number };
export function Feedbacks({ items }: { items: Review[] }) {
  const [i, set] = useState(0);
  if (!items.length) return null;
  const r = items[i];
  return (
    <section className="section reviews">
      <h2>
        Quem já <em>celebrou conosco.</em>
      </h2>
      <figure key={i} aria-live="polite">
        <Quote aria-hidden="true" />
        <blockquote>{r.text}</blockquote>
        <figcaption>
          {r.author}
          {r.rating && (
            <span aria-label={r.rating + " de 5 estrelas"}>
              {Array.from({ length: r.rating }, (_, n) => (
                <Star size={14} key={n} />
              ))}
            </span>
          )}
        </figcaption>
      </figure>
      {items.length > 1 && (
        <div className="gallery-controls">
          <button
            aria-label="Depoimento anterior"
            onClick={() => set((i + items.length - 1) % items.length)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Próximo depoimento"
            onClick={() => set((i + 1) % items.length)}
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
}

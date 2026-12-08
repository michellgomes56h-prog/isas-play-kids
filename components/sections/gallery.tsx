"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Instagram, X } from "lucide-react";
import { instagram } from "@/data/catalog";
import { Dialog } from "@/components/ui/dialog";
const photos = [
  {
    id: "kit-baby",
    name: "Espaço Baby",
    alt: "Montagem do kit com escorregador, cavalinhos e túnel sobre o tatame",
  },
  {
    id: "barraca",
    name: "Barraca de guloseimas",
    alt: "Barraca montada com cobertura listrada",
  },
  {
    id: "bolinhas",
    name: "Casinha de bolinhas",
    alt: "Casinha colorida com bolinhas e tapete de EVA",
  },
];
export function Gallery() {
  const [i, set] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        set(
          (v) =>
            ((v ?? 0) + (e.key === "ArrowRight" ? 1 : photos.length - 1)) %
            photos.length,
        );
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i]);
  return (
    <section className="section" id="trabalhos">
      <div className="gallery-head">
        <div>
          <span className="kicker">NOSSOS TRABALHOS</span>
          <h2>
            Momentos especiais.
            <br />
            <em>Memórias para sempre.</em>
          </h2>
        </div>
        <a
          className="outline"
          href={instagram}
          target="_blank"
          rel="noreferrer"
        >
          <Instagram size={17} /> Veja no Instagram
        </a>
      </div>
      <div className="gallery">
        {photos.map((p, n) => (
          <button
            key={p.id}
            onClick={() => set(n)}
            aria-label={"Ampliar " + p.name}
          >
            <Image
              src={"/images/" + p.id + ".webp"}
              alt={p.alt}
              fill
              sizes="(max-width:640px) 90vw,38vw"
              className="photo"
            />
            <span>
              {p.name}
              <Expand size={16} />
            </span>
          </button>
        ))}
      </div>
      {i !== null && (
        <Dialog
          label="Foto ampliada"
          className="photo-dialog"
          onDismiss={() => set(null)}
        >
          <button
            className="close-photo"
            aria-label="Fechar foto"
            onClick={() => set(null)}
          >
            <X />
          </button>
          <div className="lightbox-image">
            <Image
              src={"/images/" + photos[i].id + ".webp"}
              alt={photos[i].alt}
              fill
              sizes="85vw"
            />
          </div>
          <div className="gallery-controls">
            <button
              aria-label="Foto anterior"
              onClick={() => set((i + photos.length - 1) % photos.length)}
            >
              <ArrowLeft />
            </button>
            <h3 aria-live="polite">
              {photos[i].name}{" "}
              <small>
                {i + 1} / {photos.length}
              </small>
            </h3>
            <button
              aria-label="Próxima foto"
              onClick={() => set((i + 1) % photos.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </Dialog>
      )}
    </section>
  );
}

import { getImageProps } from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles, Star } from "lucide-react";
import { ShinyButton } from "@/components/ui/shiny-button";
export function Stars() {
  return (
    <div aria-hidden="true" className="stars">
      {[0, 1, 2].map((i) => (
        <span key={i}>
          <Star fill="currentColor" />
        </span>
      ))}
    </div>
  );
}
export function Hero({ go }: { go: (category: string) => void }) {
  const alt =
    "Cenário ilustrativo com brinquedos, piscina de bolinhas e balões";
  const { props: desktop } = getImageProps({
    src: "/images/hero/desktop.webp",
    alt,
    width: 1600,
    height: 900,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: mobile } = getImageProps({
    src: "/images/hero/mobile.webp",
    alt,
    width: 810,
    height: 1440,
    sizes: "100vw",
  });
  return (
    <section className="hero">
      <picture className="hero-backdrop">
        <source
          media="(max-width:700px)"
          srcSet={mobile.srcSet}
          sizes={mobile.sizes}
          width={810}
          height={1440}
        />
        {/* getImageProps supplies both art-directed, optimized image sources. */}
        <img {...desktop} alt={alt} />
      </picture>
      <div className="hero-veil" />
      <Stars />
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={15} /> O UNIVERSO DA DIVERSÃO
          </span>
          <h1>
            Onde a diversão encontra a <em>magia!</em>
          </h1>
          <p>
            Brinquedos, guloseimas e experiências especiais para transformar sua
            festa em momentos inesquecíveis em Belém.
          </p>
          <div className="hero-actions">
            <ShinyButton onClick={() => go("Todos")}>
              Solicitar meu orçamento <ArrowUpRight size={17} />
            </ShinyButton>
            <button className="text-link" onClick={() => go("Brinquedos")}>
              Explorar brinquedos <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <span className="hero-location">
        <MapPin size={14} /> Belém, Pará
      </span>
      <small className="image-credit">Imagem ilustrativa</small>
      <svg
        className="wave"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path fill="white" d="M0 25 Q270 68 650 30 T1440 29 V56 H0Z" />
      </svg>
    </section>
  );
}

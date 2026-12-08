// Rounded Top Footer from Hirael <https://hirael.com/blocks/footer/footer-02>
// MIT © Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael
import Image from "next/image";
import { ArrowUp, Instagram, MapPin, MessageCircle } from "lucide-react";
import { instagram, whatsapp } from "@/data/catalog";
export default function Footer02({
  filter,
  open,
}: {
  filter: (cat: string) => void;
  open: () => void;
}) {
  return (
    <footer className="footer" id="contato">
      <div className="footer-grid">
        <div>
          <Image
            src="/images/logo.webp"
            alt="Isa’s Play Kids"
            width={124}
            height={87}
            className="footer-logo"
          />
          <p>
            Transformando festas em momentos inesquecíveis com brinquedos,
            guloseimas e muito amor.
          </p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <h3>Explore</h3>
          <a href="#inicio">Início</a>
          <a href="#sobre">Quem somos</a>
          <a href="#trabalhos">Nossos trabalhos</a>
          <a href="#localizacao">Localização</a>
        </nav>
        <nav aria-label="Serviços">
          <h3>Serviços</h3>
          <a href="#catalogo" onClick={() => filter("Brinquedos")}>
            Brinquedos
          </a>
          <a href="#kit">Área Baby</a>
          <a href="#catalogo" onClick={() => filter("Guloseimas")}>
            Guloseimas
          </a>
          <a href="#catalogo" onClick={() => filter("Combos")}>
            Combos
          </a>
        </nav>
        <div>
          <h3>Contato</h3>
          <a href={instagram} target="_blank" rel="noreferrer">
            <Instagram size={16} /> Instagram
          </a>
          {whatsapp && (
            <a
              href={
                "https://wa.me/" +
                whatsapp +
                "?text=" +
                encodeURIComponent("Olá! Gostaria de solicitar um orçamento.")
              }
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          )}
          <a href="#localizacao">
            <MapPin size={16} /> Belém, Pará
          </a>
          <button className="footer-link" onClick={open}>
            Solicitar orçamento
          </button>
        </div>
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Isa’s Play Kids</span>
        <a href="#inicio">
          Voltar ao topo <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

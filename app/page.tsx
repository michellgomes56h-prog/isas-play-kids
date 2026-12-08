"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Plus,
  MapPin,
  Instagram,
  MessageCircle,
  Check,
  Sparkles,
  Search,
  MessagesSquare,
  PartyPopper,
} from "lucide-react";
import { products, money, whatsapp, type Product } from "@/data/catalog";
import { contactUrl } from "@/lib/contact";
import {
  restoreCart,
  restoreFavorites,
  quoteTotals,
  pending,
  type Cart,
} from "@/lib/quote";
import { ShinyButton } from "@/components/ui/shiny-button";
import Footer02 from "@/components/ui/footer-02";
import { Drawer } from "@/components/catalog/drawer";
import { Hero, Stars } from "@/components/sections/hero";
import { Gallery } from "@/components/sections/gallery";
import { Feedbacks } from "@/components/sections/feedback";
import { Navigation } from "@/components/navigation";
import { Faq } from "@/components/ui/faq";
const categories = [
  "Todos",
  "Brinquedos",
  "Espaço Baby",
  "Jogos interativos",
  "Guloseimas",
  "Combos",
  "Favoritos",
];
const faqs = [
  [
    "Como faço para solicitar um orçamento?",
    "Escolha os itens, abra o orçamento e informe a data e o bairro. " +
      (whatsapp
        ? "Envie o pedido pelo WhatsApp."
        : "Copie o pedido e envie pelo Instagram da Isa’s Play Kids."),
  ],
  [
    "Posso escolher mais de um brinquedo?",
    "Sim! Monte sua seleção e consulte a disponibilidade dos itens.",
  ],
  [
    "Existe taxa de deslocamento?",
    "A taxa depende do local da festa. Informe o bairro para a equipe confirmar o valor.",
  ],
  [
    "Como verifico a disponibilidade para minha festa?",
    "Inclua a data e o local no pedido. A equipe confirma os brinquedos e serviços disponíveis.",
  ],
  ["O que está incluso no Kit Área Baby?", products[0].description],
  [
    "Posso contratar brinquedos e guloseimas juntos?",
    "Sim. Monte um pedido único e consulte as condições das guloseimas.",
  ],
  [
    "Quais regiões vocês atendem?",
    "Atendemos eventos em Belém, Pará. Consulte a disponibilidade para o endereço da sua festa.",
  ],
];
function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={"reveal " + className}>{children}</div>;
}
function Photo({
  name,
  alt,
  priority = false,
}: {
  name: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/images/${name}.webp`}
      alt={alt}
      fill
      sizes="(max-width: 359px) 95vw, (max-width: 740px) 48vw, (max-width: 1050px) 32vw, 28vw"
      priority={priority}
      className="photo"
    />
  );
}
export default function Home() {
  const [category, setCategory] = useState("Todos"),
    [cart, setCart] = useState<Cart>({}),
    [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false),
    [open, setOpen] = useState(false),
    [menu, setMenu] = useState(false),
    [pink, setPink] = useState(false);
  const [feedback, setFeedback] = useState({ text: "", id: 0, product: "" });
  const notice = feedback.text;
  useEffect(() => {
    function read(key: string) {
      try {
        return JSON.parse(localStorage.getItem(key) || "null");
      } catch {
        return null;
      }
    }
    setCart(restoreCart(read("isa-cart")));
    setFavorites(restoreFavorites(read("isa-favorites")));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("isa-cart", JSON.stringify(cart));
      localStorage.setItem("isa-favorites", JSON.stringify(favorites));
    } catch {
      /* Selection remains available in memory. */
    }
  }, [cart, favorites, ready]);
  useEffect(() => {
    if (!feedback.text) return;
    const t = setTimeout(() => setFeedback((v) => ({ ...v, text: "" })), 2400);
    return () => clearTimeout(t);
  }, [feedback]);
  const { count } = quoteTotals(cart);
  function change(id: string, delta: number) {
    const item = products.find((p) => p.id === id);
    if (!item) return;
    setCart((current) => {
      const next = { ...current },
        n = (current[id] || 0) + delta;
      if (n <= 0) delete next[id];
      else if (Number.isSafeInteger(n)) next[id] = pending(item) ? 1 : n;
      return next;
    });
  }
  function remove(id: string) {
    setCart((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }
  function add(p: Product) {
    change(p.id, 1);
    setFeedback((v) => ({
      text: p.name + " no orçamento",
      id: v.id + 1,
      product: p.id,
    }));
  }
  const toggle = (id: string) =>
    setFavorites((f) =>
      f.includes(id) ? f.filter((x) => x !== id) : [...f, id],
    );
  function go(cat: string) {
    setCategory(cat);
    document.getElementById("catalogo")?.scrollIntoView();
  }
  const contactHref = contactUrl(
    "Olá! Gostaria de consultar o atendimento para minha festa.",
  );
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const mapSrc = mapsKey
    ? "https://www.google.com/maps/embed/v1/view?key=" +
      encodeURIComponent(mapsKey) +
      "&center=-1.4558,-48.4902&zoom=11"
    : "https://maps.google.com/maps?q=Bel%C3%A9m%2C%20Par%C3%A1%2C%20Brasil&z=11&output=embed";
  const visible = products.filter(
    (p) =>
      category === "Todos" ||
      (category === "Favoritos"
        ? favorites.includes(p.id)
        : p.category.includes(category)),
  );
  return (
    <MotionConfig reducedMotion="user">
      <Navigation
        count={count}
        open={() => setOpen(true)}
        filter={setCategory}
        menu={menu}
        setMenu={setMenu}
      />
      <main id="conteudo">
        <Hero go={go} />
        <section id="sobre" className="section about">
          <Reveal className="about-art">
            <Photo name="kit-baby" alt="Montagem do Kit Área Baby" />
            <span aria-hidden="true">
              <Heart size={18} />
            </span>
          </Reveal>
          <Reveal>
            <span className="kicker">QUEM SOMOS</span>
            <h2>
              Muito mais que diversão. <em>Criamos memórias!</em>
            </h2>
            <p>
              Trabalhando com muito amor, a Isa’s Play Kids leva alegria e
              diversão para eventos em Belém, oferecendo locação de brinquedos e
              barracas de guloseimas com padrões de alta qualidade.
            </p>
            <div className="pill-list">
              <span>♥ Atendimento com carinho</span>
              <span>✦ Diversão</span>
              <span>★ Qualidade</span>
              <span>Experiências especiais</span>
            </div>
          </Reveal>
        </section>
        <section className="section universes">
          <Reveal>
            <span className="kicker">ESCOLHA SUA AVENTURA</span>
            <h2>
              Dois universos, <em>infinitos sorrisos.</em>
            </h2>
          </Reveal>
          <div className="universe-grid">
            {[
              [
                "pula-pula",
                "Universo da diversão",
                "Brinquedos para grandes aventuras.",
                "Brinquedos",
              ],
              [
                "churros",
                "Universo das delícias",
                "Guloseimas para adoçar a festa.",
                "Guloseimas",
              ],
            ].map(([img, title, desc, cat]) => (
              <Reveal key={cat}>
                <button
                  id={cat === "Guloseimas" ? "guloseimas" : undefined}
                  className="universe"
                  onClick={() => go(cat)}
                >
                  <Photo name={img} alt={title} />
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <span>
                      Explorar <ArrowRight size={18} />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="catalogo" className="catalog-bg">
          <div className="section">
            <Reveal>
              <span className="kicker">MONTE SUA FESTA</span>
              <h2>
                Encontre a <em>diversão perfeita.</em>
              </h2>
              <p>Escolha seus favoritos e monte um orçamento do seu jeito.</p>
            </Reveal>
            <div className="filters" aria-label="Categorias" role="group">
              {categories.map((c) => (
                <button
                  key={c}
                  aria-pressed={category === c}
                  className={category === c ? "active" : ""}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="product-grid">
              {visible.map((p, i) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(i * 0.04, 0.2),
                  }}
                  className="product"
                  key={p.id}
                >
                  <div className="product-photo">
                    <Photo
                      name={
                        p.id === "cavalinho" && pink
                          ? "cavalinho-rosa"
                          : p.image
                      }
                      alt={
                        p.name +
                        (p.id === "cavalinho" ? (pink ? " rosa" : " azul") : "")
                      }
                    />
                    <button
                      className="favorite"
                      aria-label={`${favorites.includes(p.id) ? "Remover dos" : "Adicionar aos"} favoritos: ${p.name}`}
                      aria-pressed={favorites.includes(p.id)}
                      onClick={() => toggle(p.id)}
                    >
                      <Heart
                        size={21}
                        fill={favorites.includes(p.id) ? "#ec007d" : "none"}
                      />
                    </button>
                    {p.id === "kit-baby" && <span className="tag">COMBO</span>}
                  </div>
                  <div className="product-body">
                    <span className="product-category">{p.category[0]}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>{" "}
                    {p.id === "cavalinho" && (
                      <div className="swatches">
                        {[false, true].map((v) => (
                          <button
                            key={String(v)}
                            aria-pressed={pink === v}
                            aria-label={
                              "Ver cavalinho " + (v ? "rosa" : "azul")
                            }
                            onClick={() => setPink(v)}
                          >
                            <i
                              style={{ background: v ? "#d8277d" : "#254ca7" }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                    <strong>
                      {p.price === null ? "Sob consulta" : money(p.price)}
                    </strong>
                    {p.unitPending && (
                      <small>Condições e quantidade a confirmar.</small>
                    )}
                    <button
                      className="add"
                      aria-label={"Adicionar ao orçamento: " + p.name}
                      onClick={() => add(p)}
                    >
                      <Plus size={16} /> Adicionar ao orçamento
                      {feedback.product === p.id && (
                        <i
                          key={feedback.id}
                          aria-hidden="true"
                          className="confetti"
                        />
                      )}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
            {!visible.length && (
              <p>
                Nenhum favorito ainda. Escolha os itens que você mais gosta!
              </p>
            )}
            <p className="fine">
              Valores sujeitos à disponibilidade e à taxa de deslocamento.
            </p>
          </div>
        </section>
        <section className="section" id="kit">
          <Reveal className="kit">
            <Stars />
            <div className="kit-photo">
              <Photo name="kit-baby" alt="Kit Área Baby completo" />
            </div>
            <div>
              <span className="kicker">O COMBO DOS PEQUENOS</span>
              <h2>
                Um universo inteiro de diversão <em>para os pequenos!</em>
              </h2>
              {[
                "1 escorregador",
                "2 cavalinhos",
                "1 toca túnel 3 em 1",
                "Tatame colorido ou tapete",
              ].map((x) => (
                <p className="check" key={x}>
                  <Check size={18} />
                  {x}
                </p>
              ))}
              <strong className="kit-price">R$ 230,00</strong>
              <ShinyButton
                onClick={() => {
                  add(products[0]);
                  setOpen(true);
                }}
              >
                Adicionar Kit ao meu orçamento <ArrowRight size={18} />
              </ShinyButton>
            </div>
          </Reveal>
        </section>
        <section className="section steps">
          <Reveal>
            <span className="kicker">É SIMPLES!</span>
            <h2>
              Sua festa em <em>4 passos.</em>
            </h2>
          </Reveal>
          <ol className="step-grid">
            {[
              {
                icon: Search,
                title: "Explore o catálogo",
                body: "Conheça os brinquedos e as guloseimas.",
              },
              {
                icon: Heart,
                title: "Escolha seus favoritos",
                body: "Guarde suas ideias e monte a seleção.",
              },
              {
                icon: MessagesSquare,
                title: "Envie seu orçamento",
                body: "Compartilhe os itens, a data e o bairro.",
              },
              {
                icon: PartyPopper,
                title: "Acerte os detalhes",
                body: "Confirme a disponibilidade com a equipe.",
              },
            ].map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="step">
                <span>
                  <Icon size={22} />
                  <b>{i + 1}</b>
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <Gallery />
        <Feedbacks items={[]} />
        <section className="map-bg" id="localizacao">
          <Reveal className="section map-section">
            <div>
              <span className="kicker">ESTAMOS EM BELÉM</span>
              <h2>
                A diversão está <em>mais perto de você!</em>
              </h2>
              <p>
                Atendemos eventos em Belém, Pará. Consulte a disponibilidade e a
                taxa de deslocamento para sua localização.
              </p>
              <div className="map-actions">
                <ShinyButton
                  href={contactHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar pelo {whatsapp ? "WhatsApp" : "Instagram"}{" "}
                  <ArrowUpRight size={17} />
                </ShinyButton>
                <a
                  className="text-link"
                  href="https://www.google.com/maps/search/?api=1&query=Bel%C3%A9m%2C%20Par%C3%A1%2C%20Brasil"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={18} /> Abrir no Google Maps
                </a>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Região de atendimento: Belém, Pará"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={mapSrc}
              />
              <span>Região de atendimento — Belém, PA</span>
            </div>
          </Reveal>
        </section>
        <section className="section faq">
          <Reveal>
            <span className="kicker">TIRE SUAS DÚVIDAS</span>
            <h2>
              Perguntas <em>frequentes.</em>
            </h2>
          </Reveal>
          <Faq items={faqs} />
        </section>
        <section className="final-cta">
          <Stars />
          <Reveal>
            <span className="kicker">VAMOS CELEBRAR?</span>
            <h2>Vamos transformar sua festa em pura diversão?</h2>
            <p>
              Escolha seus favoritos e prepare uma comemoração cheia de alegria.
            </p>
            <ShinyButton onClick={() => go("Todos")}>
              Quero minha festa inesquecível! <ArrowUpRight size={20} />
            </ShinyButton>
          </Reveal>
        </section>
      </main>
      <Footer02 filter={setCategory} open={() => setOpen(true)} />
      {!open && !menu && (
        <a
          className="float-contact"
          href={contactHref}
          target="_blank"
          rel="noreferrer"
          aria-label={"Conversar pelo " + (whatsapp ? "WhatsApp" : "Instagram")}
        >
          {whatsapp ? <MessageCircle size={23} /> : <Instagram size={23} />}
          <span>Fale pelo {whatsapp ? "WhatsApp" : "Instagram"}</span>
        </a>
      )}
      <AnimatePresence>
        {notice && !open && (
          <motion.div
            role="status"
            className="toast"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Sparkles size={16} />
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
      <Drawer
        open={open}
        close={() => setOpen(false)}
        cart={cart}
        change={change}
        remove={remove}
        explore={() => go("Todos")}
      />
    </MotionConfig>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { ShinyButton } from "./ui/shiny-button";
export function Navigation({
  count,
  open,
  filter,
  menu,
  setMenu,
}: {
  count: number;
  open: () => void;
  filter: (cat: string) => void;
  menu: boolean;
  setMenu: (v: boolean) => void;
}) {
  const { scrollY, scrollYProgress } = useScroll();
  const [compact, setCompact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null),
    header = useRef<HTMLElement>(null);
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 28));
  useEffect(() => {
    if (!menu) return;
    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target))
        setMenu(false);
    }
    document.addEventListener("keydown", handle);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", handle);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menu, setMenu]);
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div id="inicio" />
      <motion.div
        aria-hidden="true"
        className="progress"
        style={{ scaleX: scrollYProgress }}
      />
      <header ref={header} className={"navbar" + (compact ? " compact" : "")}>
        <a
          href="#inicio"
          aria-label="Isa’s Play Kids — início"
          onClick={() => setMenu(false)}
        >
          <Image
            src="/images/logo.webp"
            alt="Isa’s Play Kids"
            width={86}
            height={60}
            priority
          />
        </a>
        <nav
          className={"navlinks" + (menu ? " expanded" : "")}
          id="menu-principal"
          aria-label="Navegação principal"
        >
          {[
            ["Início", "#inicio"],
            ["Quem somos", "#sobre"],
            ["Brinquedos", "#catalogo"],
            ["Guloseimas", "#catalogo"],
            ["Nossos trabalhos", "#trabalhos"],
            ["Localização", "#localizacao"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => {
                if (href === "#catalogo") filter(label);
                setMenu(false);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ShinyButton
            size="small"
            aria-label={"Abrir orçamento com " + count + " itens"}
            onClick={() => {
              setMenu(false);
              open();
            }}
          >
            <ShoppingBag size={17} />
            Pedir orçamento {count > 0 && <b>{count}</b>}
          </ShinyButton>
          <button
            ref={toggle}
            className="menu"
            aria-controls="menu-principal"
            aria-expanded={menu}
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}

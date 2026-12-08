"use client";
import { useState } from "react";
import {
  Copy,
  Instagram,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { ShinyButton } from "@/components/ui/shiny-button";
import { instagram, money, whatsapp, type Product } from "@/data/catalog";
import { contactUrl } from "@/lib/contact";
import {
  buildMessage,
  pending,
  quoteTotals,
  type Cart,
  type Details,
} from "@/lib/quote";
type Props = {
  open: boolean;
  close: () => void;
  cart: Cart;
  change: (id: string, delta: number) => void;
  remove: (id: string) => void;
  explore: () => void;
};
export function Drawer({ open, close, cart, change, remove, explore }: Props) {
  const [details, setDetails] = useState<Details>({
    name: "",
    date: "",
    location: "",
    notes: "",
  });
  const [copied, setCopied] = useState("");
  const { selected, subtotal } = quoteTotals(cart);
  const msg = buildMessage(cart, details);
  const finish = () => {
    setCopied("");
    close();
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(msg);
      setCopied("Orçamento copiado. Você já pode enviá-lo pelo Instagram.");
    } catch {
      setCopied(
        "Selecione o texto do orçamento e use a opção Copiar do seu dispositivo.",
      );
    }
  }
  function item(p: Product) {
    return (
      <div className="cart-item" key={p.id}>
        <div>
          <strong>{p.name}</strong>
          <small>
            {pending(p) ? "Sob consulta" : money(p.price! * cart[p.id])}
          </small>
        </div>
        {!pending(p) && (
          <div className="quantity">
            <button
              aria-label={"Diminuir quantidade de " + p.name}
              onClick={() => change(p.id, -1)}
            >
              <Minus size={15} />
            </button>
            {cart[p.id]}
            <button
              aria-label={"Aumentar quantidade de " + p.name}
              onClick={() => change(p.id, 1)}
            >
              <Plus size={15} />
            </button>
          </div>
        )}
        <button aria-label={"Remover " + p.name} onClick={() => remove(p.id)}>
          <Trash2 size={16} />
        </button>
      </div>
    );
  }
  if (!open) return null;
  return (
    <Dialog label="Seu orçamento" className="drawer" onDismiss={finish}>
      <div className="drawer-head">
        <h2>Seu orçamento</h2>
        <button aria-label="Fechar orçamento" onClick={finish}>
          <X />
        </button>
      </div>
      {!selected.length ? (
        <div className="empty">
          <p>Escolha os brinquedos e guloseimas que deseja consultar.</p>
          <button
            className="outline"
            onClick={() => {
              finish();
              explore();
            }}
          >
            Explorar o catálogo
          </button>
        </div>
      ) : (
        <>
          <div className="drawer-content">
            {selected.map(item)}
            <div className="total">
              Subtotal estimado<strong>{money(subtotal)}</strong>
            </div>
            <p className="fine">
              Deslocamento e itens sob consulta são confirmados à parte.
            </p>
            <label>
              Nome
              <input
                autoComplete="given-name"
                value={details.name}
                onChange={(e) =>
                  setDetails({ ...details, name: e.target.value })
                }
              />
            </label>
            <label>
              Data do evento
              <input
                type="date"
                value={details.date}
                onChange={(e) =>
                  setDetails({ ...details, date: e.target.value })
                }
              />
            </label>
            <label>
              Bairro / localização
              <input
                value={details.location}
                onChange={(e) =>
                  setDetails({ ...details, location: e.target.value })
                }
              />
            </label>
            <label>
              Observações
              <textarea
                rows={2}
                value={details.notes}
                onChange={(e) =>
                  setDetails({ ...details, notes: e.target.value })
                }
              />
            </label>
            {!whatsapp && (
              <>
                <p className="fine">
                  Copie seu pedido e envie pelo Instagram da Isa’s Play Kids.
                </p>
                <a
                  className="text-link"
                  href={instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={16} /> Abrir Instagram
                </a>
                <details
                  className="message-preview"
                  open={copied.startsWith("Selecione") || undefined}
                >
                  <summary>Ver texto do orçamento</summary>
                  <textarea
                    readOnly
                    aria-label="Texto do orçamento"
                    value={msg}
                    rows={7}
                    onFocus={(e) => e.target.select()}
                  />
                </details>
              </>
            )}
          </div>
          <div className="drawer-bottom">
            {whatsapp ? (
              <ShinyButton
                href={contactUrl(msg)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                Enviar pelo WhatsApp
              </ShinyButton>
            ) : (
              <ShinyButton onClick={copy}>
                <Copy size={17} /> Copiar orçamento
              </ShinyButton>
            )}
            <div className="copy-status" aria-live="polite">
              {copied}
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}

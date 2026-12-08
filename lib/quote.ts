import { products, money, type Product } from "../data/catalog";
export type Cart = Record<string, number>;
export type Details = {
  name: string;
  date: string;
  location: string;
  notes: string;
};
export const pending = (product: Product) =>
  product.unitPending || product.price === null;
export function restoreCart(input: unknown): Cart {
  const cart: Cart = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return cart;
  for (const p of products) {
    const n = (input as Record<string, unknown>)[p.id];
    if (typeof n === "number" && Number.isSafeInteger(n) && n > 0)
      cart[p.id] = pending(p) ? 1 : n;
  }
  return cart;
}
export function restoreFavorites(input: unknown): string[] {
  return Array.isArray(input)
    ? products.filter((p) => input.includes(p.id)).map((p) => p.id)
    : [];
}
export function quoteTotals(cart: Cart) {
  const selected = products.filter((p) => cart[p.id] > 0);
  return {
    selected,
    count: selected.reduce((s, p) => s + cart[p.id], 0),
    subtotal: selected.reduce(
      (s, p) => s + (pending(p) ? 0 : (p.price ?? 0) * cart[p.id]),
      0,
    ),
  };
}
export function buildMessage(cart: Cart, d: Details) {
  const { selected, subtotal } = quoteTotals(cart);
  const fixed = selected
    .filter((p) => !pending(p))
    .map(
      (p) =>
        "• " +
        p.name +
        " — " +
        cart[p.id] +
        " × " +
        money(p.price!) +
        " = " +
        money(p.price! * cart[p.id]),
    );
  const quoted = selected
    .filter(pending)
    .map(
      (p) =>
        "• " +
        p.name +
        (p.unitPending
          ? " — quantidade e condições a confirmar"
          : " — valor sob consulta"),
    );
  return [
    "Olá! Tudo bem? Gostaria de solicitar um orçamento com a Isa's Play Kids.",
    ...(fixed.length ? ["Itens selecionados:\n" + fixed.join("\n")] : []),
    ...(quoted.length ? ["Itens sob consulta:\n" + quoted.join("\n")] : []),
    "Subtotal estimado: " +
      money(subtotal) +
      " (sem deslocamento e itens sob consulta).",
    "Nome: " + (d.name.trim() || "A informar"),
    "Data do evento: " +
      (d.date.split("-").reverse().join("/") || "A informar"),
    "Local do evento: " + (d.location.trim() || "A informar"),
    "Observações: " + (d.notes.trim() || "Nenhuma"),
    "Gostaria de confirmar a disponibilidade e a taxa de deslocamento.",
  ].join("\n\n");
}

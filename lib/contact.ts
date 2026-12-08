import { instagram, whatsapp } from "../data/catalog";
export function contactUrl(message: string, phone = whatsapp) {
  return phone
    ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
    : instagram;
}

const host =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
export const siteUrl = host ? new URL(host).origin : undefined;
export const title =
  "Isa's Play Kids | Aluguel de Brinquedos e Guloseimas em Belém";
export const description =
  "Conheça a Isa's Play Kids em Belém! Locação de brinquedos infantis, Área Baby e barracas de guloseimas para transformar sua festa em momentos inesquecíveis.";

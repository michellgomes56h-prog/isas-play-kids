import type { Metadata } from "next";
import localFont from "next/font/local";
import { title, description, siteUrl } from "@/lib/site";
import { instagram } from "@/data/catalog";
import "./globals.css";
const display = localFont({
  src: "../node_modules/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});
const body = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2",
      weight: "600",
    },
  ],
  variable: "--font-body",
  display: "swap",
});
export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title,
    description,
    locale: "pt_BR",
    type: "website",
    ...(siteUrl
      ? { url: siteUrl, images: [siteUrl + "/images/hero/desktop.webp"] }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(siteUrl ? { images: [siteUrl + "/images/hero/desktop.webp"] } : {}),
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Isa's Play Kids",
    areaServed: { "@type": "City", name: "Belém, Pará, Brasil" },
    sameAs: [instagram],
    ...(siteUrl ? { url: siteUrl, image: siteUrl + "/images/logo.webp" } : {}),
  };
  return (
    <html lang="pt-BR" className={display.variable + " " + body.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}

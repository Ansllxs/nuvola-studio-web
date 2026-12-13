import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { Locale } from "./language";
import RouteCurtain from "./route-curtain";
import { SiteProvider } from "./site-context";
import "./styles.css";

export function siteMetadata(locale: Locale): Metadata {
  const en = locale === "en";
  return {
    title: { default: en ? "Nuvola Studio | Web design and development" : "Nuvola Studio | Diseño web y desarrollo", template: "%s — Nuvola Studio" },
    description: en ? "Independent web design and development studio in Costa Rica. Good design. Better code." : "Estudio independiente de diseño web y desarrollo en Costa Rica. Good design. Better code.",
    icons: { icon: "/media/favicon.svg" },
  };
}

export default function SiteDocument({ children, locale }: { children: ReactNode; locale: Locale }) {
  return <html lang={locale === "es" ? "es-CR" : "en"} data-scroll-behavior="smooth">
    <body><RouteCurtain><SiteProvider locale={locale}>{children}</SiteProvider></RouteCurtain></body>
  </html>;
}

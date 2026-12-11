import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles.css";

export const metadata: Metadata = {
  title: { default: "Nuvola Studio | Diseño web y desarrollo", template: "%s — Nuvola Studio" },
  description: "Estudio independiente de diseño web y desarrollo en Costa Rica. Good design. Better code.",
  icons: { icon: "/media/favicon.svg" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="es-CR"><body>{children}</body></html>;
}

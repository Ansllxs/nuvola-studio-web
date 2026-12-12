import type { ReactNode } from "react";
import SiteDocument, { siteMetadata } from "../site-document";

export const metadata = siteMetadata("es");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}

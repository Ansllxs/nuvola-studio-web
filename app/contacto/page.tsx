import { Suspense } from "react";
import { Footer, Header } from "../chrome";
import Contact from "../contact";

export const metadata = { title: "Contacto", description: "Contale a Nuvola Studio qué querés crear para tu negocio." };

export default function ContactPage() {
  return <><Header /><main id="contenido" className="inner-page contact-page" tabIndex={-1}>
    <Suspense fallback={null}><Contact dedicated /></Suspense>
  </main><Footer /></>;
}

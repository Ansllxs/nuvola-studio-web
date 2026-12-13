import { routes, type Locale } from "./language";
import { SocialLinks } from "./marks";

export { default as Header } from "./site-header";

export function Footer({ locale }: { locale: Locale }) {
  return <footer className="footer"><p className="footer-word" aria-hidden="true">nuvola studio</p><div className="wrap foot">
    <span>© {new Date().getFullYear()} Nuvola Studio</span>
    <span>Good design. Better code.</span>
    <a href={routes[locale].profile}>{locale === "en" ? "About Angie" : "Sobre Angie"}</a>
    <SocialLinks />
  </div></footer>;
}

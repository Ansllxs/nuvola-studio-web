import { studio } from "./content";

export { default as Header } from "./site-header";

export function Footer() {
  return <footer className="footer"><div className="wrap foot">
    <span>© {new Date().getFullYear()} Nuvola Studio</span>
    <span>Good design. Better code.</span>
    <a href={`https://www.instagram.com/${studio.instagram}/`}>Instagram <span aria-hidden="true">↗</span></a>
  </div></footer>;
}

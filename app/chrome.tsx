import { studio } from "./content";

export { default as Header } from "./site-header";

export function Footer() {
  return <footer className="footer"><p className="footer-word" aria-hidden="true">nuvola studio</p><div className="wrap foot">
    <span>© {new Date().getFullYear()} Nuvola Studio</span>
    <span>Good design. Better code.</span>
    <a href={`https://www.instagram.com/${studio.instagram}/`} target="_blank" rel="noopener noreferrer">@{studio.instagram} <span aria-hidden="true">↗</span></a>
  </div></footer>;
}

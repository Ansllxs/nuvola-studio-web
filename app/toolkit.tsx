import { toolkit } from "./content";

export default function Toolkit() {
  return <section className="toolkit" aria-labelledby="toolkit-title">
    <div className="wrap">
      <h2 id="toolkit-title" className="eyebrow">Herramientas con las que trabajo</h2>
      <ul>{toolkit.map(([tool, role]) => <li key={tool}><strong>{tool}</strong><span>{role}</span></li>)}</ul>
    </div>
  </section>;
}

"use client";

import { useEffect, useState, type FormEvent } from "react";
import { packages, studio } from "./content";
import Magnetic from "./magnetic";

export default function Contact({ dedicated = false }: { dedicated?: boolean }) {
  const Title = dedicated ? "h1" : "h2";
  const [selection, setSelection] = useState("");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    function readPackage() {
      const id = new URLSearchParams(window.location.search).get("paquete");
      setSelection(packages.find((item) => item.id === id)?.id ?? "");
      setBrief("");
      setStatus("");
    }
    readPackage();
    window.addEventListener("popstate", readPackage);
    return () => window.removeEventListener("popstate", readPackage);
  }, []);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const idea = String(data.get("idea")).trim();
    if (!idea) {
      setStatus("Contame un poco sobre tu proyecto para preparar el mensaje.");
      event.currentTarget.querySelector<HTMLTextAreaElement>("#idea")?.focus();
      return;
    }
    const title = packages.find((item) => item.id === selection)?.title ?? "Por definir";
    setBrief(`Hola, Nuvola. Soy ${String(data.get("name")).trim()}.\n\nMe interesa: ${title}.\n\n${idea}`);
    setStatus("Tu mensaje está listo para copiar.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus(studio.email ? "Mensaje copiado." : "Mensaje copiado. Pegalo en Instagram para enviarlo.");
    } catch {
      setStatus("Seleccioná el texto del mensaje y copialo manualmente.");
    }
  }

  return <section id="contacto" tabIndex={-1} className="contact">
    <div className="wrap contact-grid">
      <div>
        <p className="eyebrow">Contacto · Costa Rica</p>
        <Title className="contact-title"><span><b>¿Armamos</b></span><span><b>algo?</b></span></Title>
        <svg className="contact-star" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 6 L47 33 L74 40 L47 47 L40 74 L33 47 L6 40 L33 33 Z" /></svg>
        <p>Contame qué querés que las personas puedan hacer cuando entren a tu web.</p>
        <Magnetic><a className="button" href={`https://www.instagram.com/${studio.instagram}/`} target="_blank" rel="noopener noreferrer">@{studio.instagram} <span aria-hidden="true">↗</span></a></Magnetic>
      </div>
      <div className="contact-box">
        <form onSubmit={prepare} onChange={() => { setBrief(""); setStatus(""); }}>
          <label htmlFor="name">¿Cómo te llamás?</label>
          <input id="name" name="name" autoComplete="name" required maxLength={90} pattern=".*\S.*" />
          <label htmlFor="package">¿Qué estás buscando?</label>
          <select id="package" name="package" value={selection} onChange={(event) => setSelection(event.target.value)}>
            <option value="">Todavía lo estoy definiendo</option>
            {packages.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <label htmlFor="idea">Contame sobre tu proyecto</label>
          <textarea id="idea" name="idea" rows={3} required maxLength={1500} />
          <Magnetic><button className="button dark" type="submit">Preparar mensaje <span aria-hidden="true">↗</span></button></Magnetic>
        </form>
        {brief && <div className="brief">
          <label htmlFor="brief">Tu mensaje</label>
          <textarea id="brief" rows={4} readOnly value={brief} />
          <div className="actions">
            <button className="button" type="button" onClick={copy}>Copiar mensaje</button>
            <a className="button" href={studio.email
              ? `mailto:${studio.email}?subject=Proyecto%20web&body=${encodeURIComponent(brief)}`
              : `https://ig.me/m/${studio.instagram}`} {...(studio.email ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{studio.email ? "Abrir correo" : "Abrir DM"} <span aria-hidden="true">↗</span></a>
          </div>
        </div>}
        <p className="status" role="status">{status}</p>
      </div>
    </div>
  </section>;
}

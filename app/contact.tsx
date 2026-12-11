"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { channels, packages, services, type ChannelId } from "./content";
import Magnetic from "./magnetic";
import { ChannelMark, SocialLinks } from "./marks";
import { buildQuoteMessage, whatsappQuoteHref, type QuoteInput } from "./quote";

type Step = "form" | "channel";
type Field = "name" | "business" | "service" | "idea";
type Errors = Partial<Record<Field, string>>;

const empty: QuoteInput = { name: "", business: "", service: "", packageTitle: "", idea: "", budget: "", date: "" };

function validate(quote: QuoteInput): Errors {
  const errors: Errors = {};
  if (!quote.name.trim()) errors.name = "Escribí tu nombre.";
  if (!quote.business.trim()) errors.business = "Escribí el nombre del negocio.";
  if (!quote.service.trim()) errors.service = "Elegí el tipo de servicio.";
  if (!quote.idea.trim()) errors.idea = "Contame sobre el proyecto.";
  return errors;
}

export default function Contact({ dedicated = false }: { dedicated?: boolean }) {
  const Title = dedicated ? "h1" : "h2";
  const ChannelTitle = dedicated ? "h2" : "h3";
  const params = useSearchParams();
  const packageQuery = params.get("paquete");
  const [quote, setQuote] = useState<QuoteInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<Step>("form");
  const [notice, setNotice] = useState("");
  const [manual, setManual] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useId();
  const message = buildQuoteMessage({
    ...quote,
    packageTitle: packages.find((item) => item.title === quote.packageTitle)?.title ?? quote.packageTitle,
  });

  useEffect(() => {
    const match = packages.find((item) => item.id === packageQuery);
    if (!match) return;
    setQuote((current) => ({ ...current, packageTitle: match.title }));
  }, [packageQuery]);

  function update(field: keyof QuoteInput, value: string) {
    setQuote((current) => ({ ...current, [field]: value }));
    if (field === "name" || field === "business" || field === "service" || field === "idea") {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function move(next: Step) {
    const apply = () => setStep(next);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && "startViewTransition" in document) {
      document.startViewTransition(() => { flushSync(apply); });
      return;
    }
    apply();
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "channel") return;
    const next = validate(quote);
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      setNotice("Revisá los campos marcados para continuar.");
      document.getElementById(first)?.focus();
      return;
    }
    setNotice("");
    setManual(false);
    move("channel");
    window.requestAnimationFrame(() => document.getElementById("channel-back")?.focus());
  }

  function back() {
    setNotice("");
    setManual(false);
    move("form");
    window.requestAnimationFrame(() => document.getElementById("name")?.focus());
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setManual(false);
      setNotice("Mensaje copiado. Pegalo en la conversación. El envío lo confirmás vos.");
      return true;
    } catch {
      setManual(true);
      setNotice("No se pudo copiar automáticamente. Seleccioná el mensaje y copialo a mano.");
      document.getElementById("quote-preview")?.focus();
      return false;
    }
  }

  function openSocial(id: ChannelId) {
    const channel = channels[id];
    void copyMessage().then((copied) => {
      setNotice(copied
        ? `Mensaje copiado. Abrí ${channel.name} y pegalo en la conversación. El envío lo confirmás vos.`
        : `No se pudo copiar solo. Copiá el mensaje y pegalo en ${channel.name}.`);
    });
  }

  const invalid = Object.keys(errors).length > 0;

  return <section id="contacto" tabIndex={-1} className="contact">
    <div className="wrap contact-grid">
      <div>
        <p className="eyebrow">Contacto · Costa Rica</p>
        <Title className="contact-title"><span><b>¿Armamos</b></span><span><b>algo?</b></span></Title>
        <svg className="contact-star" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 6 L47 33 L74 40 L47 47 L40 74 L33 47 L6 40 L33 33 Z" /></svg>
        <p>Contame qué querés que las personas puedan hacer cuando entren a tu web.</p>
        <SocialLinks />
      </div>
      <div className="contact-box">
        <span className="quote-anchor" aria-hidden="true" />
        {step === "form" ? <form className="quote-panel" onSubmit={prepare} noValidate>
          {invalid && <p className="form-alert" id={errorSummary} role="alert">Revisá los campos marcados para continuar.</p>}
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" autoComplete="name" maxLength={90} value={quote.name} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} onChange={(event) => update("name", event.target.value)} />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}

          <label htmlFor="business">Nombre del negocio</label>
          <input id="business" name="business" autoComplete="organization" maxLength={120} value={quote.business} aria-invalid={!!errors.business} aria-describedby={errors.business ? "business-error" : undefined} onChange={(event) => update("business", event.target.value)} />
          {errors.business && <p className="field-error" id="business-error">{errors.business}</p>}

          <label htmlFor="service">Tipo de servicio</label>
          <select id="service" name="service" value={quote.service} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} onChange={(event) => update("service", event.target.value)}>
            <option value="">Elegí un servicio</option>
            {services.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
          </select>
          {errors.service && <p className="field-error" id="service-error">{errors.service}</p>}

          <label htmlFor="package">Paquete</label>
          <select id="package" name="package" value={quote.packageTitle} onChange={(event) => update("packageTitle", event.target.value)}>
            <option value="">Sin paquete por ahora</option>
            {packages.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
          </select>

          <label htmlFor="idea">Descripción del proyecto</label>
          <textarea id="idea" name="idea" rows={4} maxLength={1500} value={quote.idea} aria-invalid={!!errors.idea} aria-describedby={errors.idea ? "idea-error" : undefined} onChange={(event) => update("idea", event.target.value)} />
          {errors.idea && <p className="field-error" id="idea-error">{errors.idea}</p>}

          <label htmlFor="budget">Presupuesto aproximado <span className="optional">opcional</span></label>
          <input id="budget" name="budget" maxLength={80} value={quote.budget} onChange={(event) => update("budget", event.target.value)} />

          <label htmlFor="launch">Fecha deseada de lanzamiento <span className="optional">opcional</span></label>
          <input id="launch" name="launch" type="date" value={quote.date} onChange={(event) => update("date", event.target.value)} />

          <Magnetic><button className="button dark" type="submit">Preparar cotización <span aria-hidden="true">↗</span></button></Magnetic>
          <p className="status" role="status">{notice}</p>
        </form> : <div className="quote-panel channel-panel">
          <button id="channel-back" className="channel-back" type="button" onClick={back}>← Volver al formulario</button>
          <p className="eyebrow">Good things start with a conversation.</p>
          <ChannelTitle id="channel-title" ref={heading} tabIndex={-1} className="channel-title">¿Por dónde preferís contactarnos?</ChannelTitle>
          <div className="channel-list">
            <a className="channel channel-whatsapp" href={whatsappQuoteHref(message)} target="_blank" rel="noopener noreferrer" onClick={(event) => {
              const href = whatsappQuoteHref(message);
              if (href.length <= 1800) {
                setNotice("WhatsApp se abrió con el mensaje listo. Confirmá el envío en la aplicación.");
                return;
              }
              event.preventDefault();
              window.open(channels.whatsapp.href, "_blank", "noopener,noreferrer");
              void copyMessage().then((copied) => {
                setNotice(copied
                  ? "El mensaje es largo para el enlace. Quedó copiado: pegalo en WhatsApp y confirmá el envío."
                  : "El mensaje es largo. Copialo de la vista previa y pegalo en WhatsApp.");
              });
            }}>
              <span className="channel-gem" aria-hidden="true" />
              <ChannelMark id="whatsapp" />
              <span className="channel-name">WhatsApp</span>
              <span className="channel-handle">{channels.whatsapp.handle}</span>
            </a>
            <a className="channel channel-instagram" href={channels.instagram.href} target="_blank" rel="noopener noreferrer" onClick={() => openSocial("instagram")}>
              <span className="channel-gem" aria-hidden="true" />
              <ChannelMark id="instagram" />
              <span className="channel-name">Instagram</span>
              <span className="channel-handle">{channels.instagram.handle}</span>
            </a>
            <a className="channel channel-facebook" href={channels.facebook.href} target="_blank" rel="noopener noreferrer" onClick={() => openSocial("facebook")}>
              <span className="channel-gem" aria-hidden="true" />
              <ChannelMark id="facebook" />
              <span className="channel-name">Facebook</span>
              <span className="channel-handle">Pegá el mensaje en la conversación</span>
            </a>
          </div>
          <label htmlFor="quote-preview">Vista previa del mensaje</label>
          <textarea id="quote-preview" readOnly value={message} rows={8} />
          <div className="actions">
            <button className="button" type="button" onClick={() => void copyMessage()}>Copiar mensaje</button>
          </div>
          {manual && <p className="field-error">Seleccioná el texto de la vista previa y copialo manualmente.</p>}
          <p className="status" role="status">{notice}</p>
        </div>}
      </div>
    </div>
  </section>;
}

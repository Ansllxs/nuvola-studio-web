"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { channels, type ChannelId } from "./content";
import { packagesFor } from "./localized-content";
import { useSite } from "./site-context";
import Magnetic from "./magnetic";
import { ChannelMark, SocialLinks } from "./marks";
import type { QuoteInput } from "./quote";

type Step = "form" | "channel";
type Field = "name" | "business" | "service" | "idea";
type Errors = Partial<Record<Field, string>>;

function validate(quote: QuoteInput, en: boolean): Errors {
  const errors: Errors = {};
  if (!quote.name.trim()) errors.name = en ? "Enter your name." : "Escribí tu nombre.";
  if (!quote.business.trim()) errors.business = en ? "Enter your business name." : "Escribí el nombre del negocio.";
  if (!quote.service.trim()) errors.service = en ? "Choose an option." : "Elegí una opción.";
  if (!quote.idea.trim()) errors.idea = en ? "Tell us about your project." : "Contame sobre el proyecto.";
  return errors;
}

export default function Contact({ dedicated = false }: { dedicated?: boolean }) {
  const Title = dedicated ? "h1" : "h2";
  const ChannelTitle = dedicated ? "h2" : "h3";
  const params = useSearchParams();
  const packageQuery = params.get("paquete") ?? params.get("package");
  const { locale, en, quote, setQuote, notice, setNotice, manual, setManual, message, copyMessage, chatHref, onChat } = useSite();
  const packages = packagesFor(locale);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<Step>("form");
  const previousStep = useRef(step);
  const errorSummary = useId();

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    const target = document.getElementById(step === "form" ? "name" : "channel-back");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step]);

  useEffect(() => {
    const match = packages.find((item) => item.id === packageQuery);
    if (!match) return;
    setQuote((current) => ({ ...current, service: match.title }));
  }, [packageQuery, packages, setQuote]);

  function update(field: keyof QuoteInput, value: string) {
    setNotice("");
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
    const next = validate(quote, en);
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setNotice("");
    setManual(false);
    move("channel");
  }

  function back() {
    setNotice("");
    setManual(false);
    move("form");
  }

  const invalid = Object.keys(errors).length > 0;

  return <section id="contacto" tabIndex={-1} className="contact">
    <div className="wrap contact-grid">
      <div>
        <p className="eyebrow">{en ? "Contact · Costa Rica" : "Contacto · Costa Rica"}</p>
        <Title className="contact-title"><span><b>{en ? "Let’s build" : "¿Armamos"}</b></span><span><b>{en ? "something." : "algo?"}</b></span></Title>
        <svg className="contact-star" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 6 L47 33 L74 40 L47 47 L40 74 L33 47 L6 40 L33 33 Z" /></svg>
        <p>{en ? "What would you like visitors to be able to do on your site?" : "Contame qué querés que las personas puedan hacer cuando entren a tu web."}</p>
        <SocialLinks />
      </div>
      <div className="contact-box">
        <span className="quote-anchor" aria-hidden="true" />
        {step === "form" ? <form className="quote-panel" onSubmit={prepare} noValidate>
          {invalid && <p className="form-alert" id={errorSummary} role="alert">{en ? "Check the highlighted fields to continue." : "Revisá los campos marcados para continuar."}</p>}
          <label htmlFor="name">{en ? "Name" : "Nombre"}</label>
          <input id="name" name="name" autoComplete="name" maxLength={90} value={quote.name} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} onChange={(event) => update("name", event.target.value)} />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}

          <label htmlFor="business">{en ? "Business name" : "Nombre del negocio"}</label>
          <input id="business" name="business" autoComplete="organization" maxLength={120} value={quote.business} aria-invalid={!!errors.business} aria-describedby={errors.business ? "business-error" : undefined} onChange={(event) => update("business", event.target.value)} />
          {errors.business && <p className="field-error" id="business-error">{errors.business}</p>}

          <label htmlFor="service">{en ? "What do you need?" : "¿Qué necesitás?"}</label>
          <select id="service" name="service" value={quote.service} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} onChange={(event) => update("service", event.target.value)}>
            <option value="">{en ? "Choose an option" : "Elegí una opción"}</option>
            {packages.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
            <option>{en ? "Website redesign" : "Rediseño web"}</option>
            <option>{en ? "I need guidance" : "Quiero orientación"}</option>
          </select>
          {errors.service && <p className="field-error" id="service-error">{errors.service}</p>}

          <label htmlFor="idea">{en ? "About your project" : "Descripción del proyecto"}</label>
          <textarea id="idea" name="idea" rows={4} maxLength={1500} value={quote.idea} aria-invalid={!!errors.idea} aria-describedby={errors.idea ? "idea-error" : undefined} onChange={(event) => update("idea", event.target.value)} />
          {errors.idea && <p className="field-error" id="idea-error">{errors.idea}</p>}

          <label htmlFor="budget">{en ? "Estimated budget" : "Presupuesto aproximado"} <span className="optional">{en ? "optional" : "opcional"}</span></label>
          <input id="budget" name="budget" maxLength={80} value={quote.budget} onChange={(event) => update("budget", event.target.value)} />

          <label htmlFor="launch">{en ? "Target launch date" : "Fecha deseada de lanzamiento"} <span className="optional">{en ? "optional" : "opcional"}</span></label>
          <input id="launch" name="launch" type="date" value={quote.date} onChange={(event) => update("date", event.target.value)} />

          <Magnetic><button className="button dark" type="submit">{en ? "Prepare quote request" : "Preparar cotización"} <span aria-hidden="true">↗</span></button></Magnetic>
          <p className="status" role="status">{notice}</p>
          {manual && <textarea aria-label={en ? "Your message" : "Tu mensaje"} readOnly value={message} rows={6} />}
        </form> : <div className="quote-panel channel-panel">
          <button id="channel-back" className="channel-back" type="button" onClick={back}>{en ? "← Back to form" : "← Volver al formulario"}</button>
          <p className="eyebrow">{en ? "Let’s talk about your project" : "Hablemos de tu proyecto"}</p>
          <ChannelTitle id="channel-title" tabIndex={-1} className="channel-title">{en ? "How would you like to get in touch?" : "¿Por dónde preferís contactarnos?"}</ChannelTitle>
          <div className="channel-list">
            {(Object.keys(channels) as ChannelId[]).map(id => <a key={id} className={"channel channel-" + id}
              href={chatHref(id)} target="_blank" rel="noopener noreferrer" onClick={() => onChat(id)}>
              <span className="channel-gem" aria-hidden="true" />
              <ChannelMark id={id} />
              <span className="channel-name">{channels[id].name}</span>
              <span className="channel-handle">{id === "whatsapp" ? channels[id].handle : en ? "Copy message and open chat" : "Copiar mensaje y abrir chat"}</span>
            </a>)}
          </div>
          <label htmlFor="quote-preview">{en ? "Message preview" : "Vista previa del mensaje"}</label>
          <textarea id="quote-preview" readOnly value={message} rows={8} />
          <div className="actions">
            <button className="button" type="button" onClick={() => void copyMessage()}>{en ? "Copy message" : "Copiar mensaje"}</button>
          </div>
          <p className="status" role="status">{notice}</p>
        </div>}
      </div>
    </div>
  </section>;
}

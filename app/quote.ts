import { channels } from "./content";
import type { Locale } from "./language";

export type QuoteInput = {
  name: string;
  business: string;
  service: string;
  idea: string;
  budget: string;
  date: string;
};

export function formatLaunchDate(value: string, locale: Locale = "es") {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value.trim();
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-CR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(year, month - 1, day));
}

export function buildQuoteMessage(input: QuoteInput, locale: Locale = "es") {
  const en = locale === "en";
  const fields = [
    [en ? "Name" : "Nombre", input.name],
    [en ? "Business" : "Negocio", input.business],
    [en ? "Service" : "Servicio", input.service],
    [en ? "About my project" : "Sobre mi proyecto", input.idea],
    [en ? "Estimated budget" : "Presupuesto aproximado", input.budget],
    [en ? "Target launch date" : "Fecha deseada", formatLaunchDate(input.date, locale)],
  ];
  return [
    en ? "Hi, Nuvola Studio! I’d like to request a quote." : "¡Hola, Nuvola Studio! Me gustaría cotizar un proyecto.",
    ...fields.filter(([, value]) => value.trim()).map(([label, value]) => label + ": " + value.trim()),
    en ? "I’d love to hear how we could work together." : "Me gustaría recibir más información sobre cómo podemos trabajar juntos.",
  ].join("\n\n");
}

export function whatsappQuoteHref(message: string) {
  return `${channels.whatsapp.href}?text=${encodeURIComponent(message)}`;
}

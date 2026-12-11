import { channels } from "./content";

export type QuoteInput = {
  name: string;
  business: string;
  service: string;
  packageTitle: string;
  idea: string;
  budget: string;
  date: string;
};

export function formatLaunchDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value.trim();
  return new Intl.DateTimeFormat("es-CR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(year, month - 1, day));
}

export function buildQuoteMessage(input: QuoteInput) {
  const lines = [
    "¡Hola, Nuvola Studio! Me gustaría cotizar un proyecto.",
    "",
    `Nombre: ${input.name.trim()}`,
    "",
    `Negocio: ${input.business.trim()}`,
    "",
    `Servicio: ${input.service.trim()}`,
  ];
  if (input.packageTitle.trim()) lines.push("", `Paquete: ${input.packageTitle.trim()}`);
  lines.push("", `Sobre mi proyecto: ${input.idea.trim()}`);
  if (input.budget.trim()) lines.push("", `Presupuesto aproximado: ${input.budget.trim()}`);
  if (input.date.trim()) lines.push("", `Fecha deseada: ${formatLaunchDate(input.date)}`);
  lines.push("", "Me gustaría recibir más información sobre cómo podemos trabajar juntos.");
  return lines.join("\n");
}

export function whatsappQuoteHref(message: string) {
  return `${channels.whatsapp.href}?text=${encodeURIComponent(message)}`;
}

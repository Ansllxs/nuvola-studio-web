"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { channels, type ChannelId } from "./content";
import type { Locale } from "./language";
import { buildQuoteMessage, whatsappQuoteHref, type QuoteInput } from "./quote";

const empty: QuoteInput = { name: "", business: "", service: "", idea: "", budget: "", date: "" };

function useSiteState(locale: Locale) {
  const en = locale === "en";
  const [quote, setQuote] = useState<QuoteInput>(empty);
  const [notice, setNotice] = useState("");
  const [manual, setManual] = useState(false);
  const message = Object.values(quote).some(value => value.trim()) ? buildQuoteMessage(quote, locale) : "";

  async function copyMessage() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setManual(false);
      setNotice(en ? "Message copied. Paste it in the chat and send it when you’re ready." : "Mensaje copiado. Pegalo en el chat y envialo cuando querás.");
    } catch {
      setManual(true);
      setNotice(en ? "Select the message below and copy it manually." : "Seleccioná el mensaje y copialo a mano.");
    }
  }

  function chatHref(id: ChannelId) {
    return id === "whatsapp" && message ? whatsappQuoteHref(message) : channels[id].href;
  }

  function onChat(id: ChannelId) {
    if (!message) return;
    if (id !== "whatsapp") void copyMessage();
    else setNotice(en ? "Your message is ready. Confirm in WhatsApp to send it." : "Tu mensaje está listo. Confirmá el envío en WhatsApp.");
  }

  return { locale, en, quote, setQuote, notice, setNotice, manual, setManual, message, copyMessage, chatHref, onChat };
}

const SiteContext = createContext<ReturnType<typeof useSiteState> | null>(null);

export function SiteProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useSiteState(locale);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("Missing SiteProvider");
  return site;
}

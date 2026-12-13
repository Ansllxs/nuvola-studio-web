export type Locale = "es" | "en";

export const routes = {
  es: { home: "/", profile: "/sobre-mi/", projects: "/proyectos/", services: "/servicios/", contact: "/contacto/", compact: "/proyectos/compacta/" },
  en: { home: "/en/", profile: "/en/about/", projects: "/en/projects/", services: "/en/services/", contact: "/en/contact/", compact: "/en/projects/compact/" },
};

export function switchLanguage(pathname: string, from: Locale) {
  const source = routes[from];
  const target = routes[from === "es" ? "en" : "es"];
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  for (const key of Object.keys(source) as (keyof typeof source)[]) {
    if (source[key] === path) return target[key];
  }
  if (path.startsWith(source.projects)) return target.projects + path.slice(source.projects.length);
  return target.home;
}

export function quoteUrl(locale: Locale, id: string) {
  return routes[locale].contact + (locale === "en" ? "?package=" : "?paquete=") + encodeURIComponent(id);
}

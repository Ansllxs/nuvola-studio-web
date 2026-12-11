export const studio = {
  instagram: "nuvola.studio",
  email: "",
};

type Pricing = { amount: number; currency: "CRC" | "USD"; draft?: boolean } | null;

type Package = {
  id: string;
  title: string;
  description: string;
  includes: string[];
  price: Pricing;
};

export const packages: Package[] = [
  {
    id: "landing",
    title: "Landing page",
    description: "Una sola página para presentar una idea y llevar a la gente a una acción concreta.",
    includes: ["Una página adaptada a celular", "Diseño y desarrollo", "Llamada a la acción"],
    price: null,
  },
  {
    id: "sitio",
    title: "Sitio web",
    description: "Un espacio propio para contar qué hacés, mostrar tu trabajo y recibir consultas.",
    includes: ["Arquitectura de contenido", "Varias páginas a medida", "Metadatos para buscadores"],
    price: null,
  },
  {
    id: "medida",
    title: "Web a medida",
    description: "Un sitio con funciones específicas para facilitar algo que hoy hacés por aparte.",
    includes: ["Flujos personalizados", "Integraciones según alcance", "Pruebas del flujo principal"],
    price: null,
  },
];

export function packagePrice(price: Pricing) {
  if (!price) return "Por cotización";
  const amount = new Intl.NumberFormat("es-CR", { style: "currency", currency: price.currency }).format(price.amount);
  return price.draft ? `Desde ${amount} · precio preliminar` : `Desde ${amount}`;
}

export const projects = [
  {
    slug: "bioenergy",
    name: "Bioenergy Solutions",
    kind: "Diseño web · Mockups aprobados",
    practice: "Qué se diseñó",
    walkTitle: "De la portada a los casos",
    description: "Una propuesta web para presentar soluciones energéticas y darle espacio a los casos de la empresa.",
    detail: "El diseño organiza la oferta por tipo de solución y conecta la portada con páginas de empresa y casos. La galería muestra las composiciones aprobadas.",
    cover: "/media/Bioenergy-aprobado-Home.webp",
    compact: "/media/Bioenergy-aprobado-Home.webp",
    compactLabel: "Mockup aprobado en marco compacto",
    gallery: [
      { file: "Bioenergy-aprobado-Home.webp", label: "Portada", note: "La portada organiza la oferta por tipo de solución.", width: 420, height: 831 },
      { file: "Bioenergy-aprobado-About.webp", label: "Nosotros", note: "Desde la portada se sigue hacia la página de la empresa.", width: 420, height: 710 },
      { file: "Bioenergy-aprobado-Casos.webp", label: "Casos", note: "El recorrido llega a los casos. Estas son las composiciones aprobadas.", width: 420, height: 670 },
    ],
  },
  {
    slug: "coeli",
    name: "COELI Barber Club",
    kind: "Desarrollo web · Reservas en línea",
    practice: "Qué se desarrolló",
    walkTitle: "De la portada a la cita",
    description: "Un sitio para conocer la barbería y reservar una cita desde la portada.",
    detail: "El flujo de reserva guía a la persona desde la selección del servicio hasta la elección de fecha y hora y la confirmación de datos.",
    cover: "/media/coeli-cover.webp",
    compact: "/media/coeli-mobile.webp",
    compactLabel: "Captura del flujo de reserva en celular",
    gallery: [
      { file: "01-COELI-Web.webp", label: "Portada del sitio", note: "La portada presenta la barbería. La reserva arranca desde ahí.", width: 1080, height: 1350 },
      { file: "02-COELI-Web.webp", label: "Selección de servicio", note: "El primer paso del flujo es elegir el servicio.", width: 1080, height: 1350 },
      { file: "03-COELI-Web.webp", label: "Selección de fecha y hora", note: "Después se elige la fecha y la hora.", width: 1080, height: 1350 },
      { file: "04-COELI-Web.webp", label: "Datos y confirmación", note: "El recorrido cierra con la confirmación de los datos.", width: 1080, height: 1350 },
    ],
  },
  {
    slug: "morpho",
    name: "Morpho Adventures",
    kind: "Diseño web · Prototipo",
    practice: "Qué se diseñó",
    walkTitle: "De la portada al tour",
    description: "Un prototipo web para descubrir tours y filtrar experiencias por tipo de actividad.",
    detail: "El prototipo conecta una portada visual con el catálogo de tours. El filtro permite acotar las opciones según la actividad que la persona quiere hacer.",
    cover: "/media/morpho-home.webp",
    compact: "/media/morpho-home.webp",
    compactLabel: "Portada del prototipo en marco compacto",
    gallery: [
      { file: "morpho-home.webp", label: "Portada del prototipo", note: "La portada introduce el destino y permite seguir al catálogo.", width: 1280, height: 1713 },
      { file: "morpho-tours.webp", label: "Catálogo de tours", note: "El catálogo presenta las experiencias disponibles en el prototipo.", width: 1280, height: 3451 },
      { file: "morpho-filtro.webp", label: "Filtro por actividad", note: "El filtro acota el catálogo según lo que la persona quiere hacer.", width: 1280, height: 1751 },
    ],
  },
];


export const services = [
  { id: "diseno", title: "Diseño web", description: "Estructura, dirección visual y prototipos para que la gente sepa qué hacer desde la primera pantalla.", points: ["Arquitectura de contenido", "Diseño para distintos tamaños", "Prototipos navegables"] },
  { id: "desarrollo", title: "Desarrollo web", description: "Del diseño al navegador, cuidando la navegación, la legibilidad y los tiempos de carga.", points: ["Landings y sitios web", "Navegación con teclado", "Pruebas en pantallas distintas"] },
  { id: "medida", title: "Flujos a medida", description: "Funciones web que conectan las necesidades del negocio con las acciones de sus visitantes.", points: ["Reservas y catálogos", "Formularios", "Integraciones según alcance"] },
  { id: "rediseno", title: "Rediseño web", description: "Revisamos dónde se pierde la gente y qué partes del sitio todavía cumplen su propósito.", points: ["Revisión de la web actual", "Jerarquía y navegación", "Mejoras por etapas"] },
];

export const toolkit = [
  ["Figma", "Diseño y prototipos"],
  ["Cursor", "Desarrollo"],
  ["Notion", "Planeación y documentación"],
  ["Adobe", "Edición y piezas visuales"],
];

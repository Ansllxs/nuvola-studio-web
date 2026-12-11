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
    description: "Una propuesta web para presentar soluciones energéticas y darle espacio a los casos de la empresa.",
    detail: "El diseño organiza la oferta por tipo de solución y conecta la portada con páginas de empresa y casos. La galería muestra las composiciones aprobadas.",
    cover: "/media/Bioenergy-aprobado-Home.webp",
    gallery: [
      { file: "Bioenergy-aprobado-Home.webp", label: "Portada", width: 420, height: 831 },
      { file: "Bioenergy-aprobado-About.webp", label: "Nosotros", width: 420, height: 710 },
      { file: "Bioenergy-aprobado-Casos.webp", label: "Casos", width: 420, height: 670 },
    ],
  },
  {
    slug: "coeli",
    name: "COELI Barber Club",
    kind: "Desarrollo web · Reservas en línea",
    description: "Un sitio para conocer la barbería y reservar una cita desde la portada.",
    detail: "El flujo de reserva guía a la persona desde la selección del servicio hasta la elección de fecha y hora y la confirmación de datos.",
    cover: "/media/coeli-cover.webp",
    gallery: [
      { file: "01-COELI-Web.webp", label: "Portada del sitio", width: 1080, height: 1350 },
      { file: "02-COELI-Web.webp", label: "Selección de servicio", width: 1080, height: 1350 },
      { file: "03-COELI-Web.webp", label: "Selección de fecha y hora", width: 1080, height: 1350 },
      { file: "04-COELI-Web.webp", label: "Datos y confirmación", width: 1080, height: 1350 },
    ],
  },
];

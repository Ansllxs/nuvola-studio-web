import { packages, projects, services } from "./content";
import type { Locale } from "./language";

const packageCopy: Record<string, Pick<(typeof packages)[number], "title" | "description" | "includes" | "details">> = {
  landing: {
    title: "Landing page",
    description: "One page to introduce an idea and give visitors a clear next step.",
    includes: ["One mobile-friendly page", "Design and development", "A clear call to action"],
    details: [
      { title: "A single goal", description: "We bring what you offer, who it’s for and what to do next into one clear page." },
      { title: "Designed for your brand", description: "We choose the layout, type and color palette before we start building." },
      { title: "Desktop and mobile", description: "We adapt the layout and controls to different screen sizes." },
      { title: "One main action", description: "We connect the page to your preferred contact channel or destination." },
    ],
  },
  sitio: {
    title: "Website",
    description: "A place to tell your story, share your work and hear from prospective clients.",
    includes: ["Content structure", "Custom pages", "Search metadata"],
    details: [
      { title: "A map of your site", description: "We decide what deserves its own page and how the pages fit together." },
      { title: "A consistent visual identity", description: "Each page uses the same visual language, with a layout that suits its content." },
      { title: "Navigation across devices", description: "We check menus, links and readability on phones and larger screens." },
      { title: "Search results", description: "We write titles and descriptions for the pages included in the project." },
    ],
  },
  medida: {
    title: "Custom website",
    description: "A website built around a task your business currently handles elsewhere.",
    includes: ["Custom workflows", "Agreed integrations", "Testing the main user journey"],
    details: [
      { title: "A specific task", description: "We start with what you want to make easier, like booking a visit or browsing a catalog." },
      { title: "The journey before the code", description: "We map the screens, actions and states people need to complete the task." },
      { title: "Integrations", description: "We identify the tools your website needs to connect to and define what each connection will do." },
      { title: "Testing", description: "We check how the main workflow responds to the scenarios agreed on for the project." },
    ],
  },
};

const englishPackages = packages.map(item => ({ ...item, ...packageCopy[item.id] }));
export const packagesFor = (locale: Locale) => locale === "en" ? englishPackages : packages;

const englishServices: typeof services = [
  { id: "diseno", title: "Web design", description: "Page structure, art direction and prototypes that make the next step clear from the first screen.", points: ["Content structure", "Responsive layouts", "Interactive prototypes"] },
  { id: "desarrollo", title: "Web development", description: "We turn designs into websites with careful attention to navigation, readability and load times.", points: ["Landing pages and websites", "Keyboard navigation", "Testing across screen sizes"] },
  { id: "medida", title: "Custom workflows", description: "Features built around the tasks your visitors need to complete.", points: ["Bookings and catalogs", "Forms", "Integrations"] },
  { id: "rediseno", title: "Website redesign", description: "We look at where visitors get stuck and which parts of your current site still work well.", points: ["Site review", "Visual hierarchy and navigation", "Phased improvements"] },
];
export const servicesFor = (locale: Locale) => locale === "en" ? englishServices : services;

type ProjectCopy = Pick<(typeof projects)[number], "description" | "story" | "storyTitle" | "detail" | "galleryTitle" | "compactLabel"> & {
  screens: [string, string][];
};
const projectCopy: Record<string, ProjectCopy> = {
  bioenergy: {
    description: "We designed a site that shows how Bioenergy brings solar power to homes and businesses across Costa Rica.",
    story: "A produce shop in Nicoya and a home in Atenas have something in common. The same team installed solar panels on both roofs. Bioenergy designs and installs solar power systems across Costa Rica, reaching even remote communities.",
    storyTitle: "The story behind each rooftop",
    detail: "We put Bioenergy’s installations at the heart of the site. Each entry in the gallery pairs a photo of the property with its location and system specifications. Someone considering solar power can start with a project that looks like their own.",
    galleryTitle: "Bioenergy at work",
    compactLabel: "Mobile homepage with a link to request a solar quote",
    screens: [
      ["Solar power", "Visitors can explore the systems on offer or request an assessment for their property right from the homepage."],
      ["The team", "Bioenergy shares its history in Costa Rica and explains how it pairs solar panels with batteries to store energy."],
      ["Installations", "Photos show where the panels sit on each property and how much space they take up."],
    ],
  },
  coeli: {
    description: "We built COELI’s website so you can get a feel for the barbershop, choose a cut and book with your barber.",
    story: "At COELI, haircuts, beard trims and brow shaping are all part of the same ritual. Each client decides whether to drop in for a touch-up or settle in for the full experience.",
    storyTitle: "Before you take a seat",
    detail: "We built a booking system that shows how much each option costs and how long it takes. Regulars can book straight from the homepage. First-time visitors can take a look around the shop and browse the barbers’ work before they decide.",
    galleryTitle: "An appointment at COELI",
    compactLabel: "Haircut and beard options with a booking button on mobile",
    screens: [
      ["The barbershop", "The homepage pairs COELI’s signature black and gold with a photo of the barber at work."],
      ["Your cut", "Compare prices and appointment lengths, and see what each combination includes."],
      ["Your schedule", "Pick a day and choose an available time that works for you."],
      ["Your appointment", "Check your barber, time and price on one screen before confirming."],
    ],
  },
  morpho: {
    description: "We designed Morpho’s website to help visitors to La Fortuna choose tours and plan their trip.",
    story: "Some visitors come to La Fortuna to paddle across Lake Arenal. Others want to walk among the treetops. Morpho Adventures brings those experiences together and helps travelers plan an itinerary, from what to do to where to stay.",
    storyTitle: "La Fortuna at your own pace",
    detail: "We designed the site for travelers who are still getting to know the area. The homepage gives you a glimpse of the landscape and the catalog lets you explore by activity. Find a tour you like and you can message Morpho on WhatsApp to book it.",
    galleryTitle: "A day of adventure",
    compactLabel: "La Fortuna homepage with a link to explore tours on mobile",
    screens: [
      ["La Fortuna", "The volcano, wildlife and rivers give you a first look at the region."],
      ["Trails and bridges", "Compare a hike to Río Celeste with a walk across the hanging bridges."],
      ["On the river", "Filter by water adventures to find the river float, its price and what to bring."],
    ],
  },
};

const englishProjects = projects.map(project => {
  const { screens, ...copy } = projectCopy[project.slug];
  return {
    ...project, ...copy,
    gallery: project.gallery.map((item, index) => ({ ...item, label: screens[index][0], note: screens[index][1] })),
  };
});
export const projectsFor = (locale: Locale) => locale === "en" ? englishProjects : projects;
export type Project = ReturnType<typeof projectsFor>[number];

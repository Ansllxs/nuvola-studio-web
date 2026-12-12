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

type ProjectCopy = Pick<(typeof projects)[number], "category" | "service" | "status" | "walkTitle" | "description" | "detail" | "compactLabel"> & {
  screens: [string, string][];
};
const projectCopy: Record<string, ProjectCopy> = {
  bioenergy: {
    category: "Web design", service: "Design", status: "Approved mockups",
    walkTitle: "From the homepage to case studies",
    description: "A website concept that introduces Bioenergy’s energy solutions and puts its projects in context.",
    detail: "The homepage groups solutions by type and leads visitors to the company story and case studies. The gallery shows the approved designs.",
    compactLabel: "Mobile homepage",
    screens: [
      ["Homepage", "The homepage groups the company’s offerings by type of solution."],
      ["About", "Visitors can go from the homepage to the company story."],
      ["Case studies", "The journey ends with the company’s projects, shown here in the approved designs."],
    ],
  },
  coeli: {
    category: "Web development", service: "Development", status: "Online booking",
    walkTitle: "From the homepage to an appointment",
    description: "A barbershop website where visitors can get to know the team and start booking from the homepage.",
    detail: "The booking flow guides visitors through choosing a service, finding a date and time, and confirming their details.",
    compactLabel: "Mobile booking flow",
    screens: [
      ["Homepage", "Visitors can learn about the barbershop and start a booking from the same page."],
      ["Service selection", "The first step is choosing a service."],
      ["Date and time", "Visitors then choose an available time."],
      ["Confirmation", "The final step lets visitors review their details."],
    ],
  },
  morpho: {
    category: "Web design", service: "Design", status: "Prototype",
    walkTitle: "From the homepage to a tour",
    description: "A web prototype for exploring tours and filtering experiences by activity.",
    detail: "The homepage introduces the destination and leads into a tour catalog. Visitors can narrow the selection by the kind of activity they’re looking for.",
    compactLabel: "Mobile homepage",
    screens: [
      ["Prototype homepage", "The homepage introduces the destination and leads to the tour catalog."],
      ["Tour catalog", "Visitors can browse the experiences offered in the prototype."],
      ["Activity filter", "A filter narrows the results by type of activity."],
    ],
  },
};

const englishProjects = projects.map(project => {
  const { screens, ...copy } = projectCopy[project.slug];
  return {
    ...project, ...copy, kind: copy.category + " · " + copy.status,
    gallery: project.gallery.map((item, index) => ({ ...item, label: screens[index][0], note: screens[index][1] })),
  };
});
export const projectsFor = (locale: Locale) => locale === "en" ? englishProjects : projects;
export type Project = ReturnType<typeof projectsFor>[number];

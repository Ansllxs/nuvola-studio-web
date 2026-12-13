import Link from "next/link";
import { projectsFor, type Project } from "./localized-content";
import { routes, type Locale } from "./language";
import CaseImage from "./case-image";
import SwipeRow from "./swipe-row";

const phoneOf = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function CaseStudy({ project, locale }: { project: Project; locale: Locale }) {
  const en = locale === "en";
  const base = routes[locale].projects;
  const projects = projectsFor(locale);
  const cover = project.slug === "coeli" ? project.gallery[0] : null;
  const gallery = cover ? project.gallery.slice(1) : project.gallery;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const phone = phoneOf(project.slug);

  return <>
    <section className={`case-hero ${project.slug}`}>
      <div className="wrap">
        <Link className="back" href={base}>← {en ? "Back to projects" : "Volver al portafolio"}</Link>
        <div className="case-split">
          <h1>{project.name}</h1>
          <p className="case-story">{project.story}</p>
        </div>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-project">
      <div className="wrap case-split">
        <div>
          <h2 id="case-project">{project.storyTitle}<span>.</span></h2>
          <p>{project.detail}</p>
        </div>
        <div className="device-pair">
          <div className="device-frame device-laptop">
            <img src={project.preview ?? project.cover} alt={`${project.name}: ${en ? "Desktop view" : "Vista de escritorio"}`} {...project.previewSize} />
          </div>
          <div className={`device-frame device-phone seat-${project.slug}`}>
            <img src={project.compact} alt={`${project.name}: ${project.compactLabel}`} width={phone.width} height={phone.height} />
          </div>
        </div>
      </div>
    </section>

    <section className="case-block case-experience" aria-labelledby="case-gallery">
      <div className="wrap">
        <h2 id="case-gallery">{project.galleryTitle}<span>.</span></h2>
        {cover && <figure className="case-cover">
          <CaseImage label={cover.label} en={en}>
            <img src={`/media/${cover.file}`} alt={cover.label} width={cover.width} height={cover.height} />
          </CaseImage>
          <figcaption>{cover.note}</figcaption>
        </figure>}
        <SwipeRow as="ul" className={`case-gallery case-gallery-${project.slug}`}
          label={project.galleryTitle} labels={gallery.map(item => item.label)}>
          {gallery.map((item) => <li className="step" key={item.file}>
            <CaseImage label={item.label} en={en}>
              {"crop" in item && item.crop ? (
                <svg width={item.crop.width} height={item.crop.height} role="img" aria-label={item.label}
                  viewBox={`${item.crop.x} ${item.crop.y} ${item.crop.width} ${item.crop.height}`}>
                  <image href={`/media/${item.file}`} width={item.width} height={item.height} />
                </svg>
              ) : (
                <img src={`/media/${item.file}`} alt={item.label} width={item.width} height={item.height} />
              )}
            </CaseImage>
            <div className="step-copy">
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </div>
          </li>)}
        </SwipeRow>
      </div>
    </section>

    <section className="case-next" aria-labelledby="case-next">
      <div className="wrap">
        <p className="eyebrow" id="case-next">{en ? "Next project" : "Siguiente proyecto"}</p>
        <Link className="case-next-link" href={base + next.slug + "/"}>{next.name} <span aria-hidden="true">→</span></Link>
        <Link className="back" href={base}>{en ? "Back to projects" : "Volver al portafolio"}</Link>
      </div>
    </section>
  </>;
}

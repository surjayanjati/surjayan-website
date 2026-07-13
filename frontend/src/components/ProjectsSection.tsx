"use client";

import { useRef } from "react";
import Link from "next/link";
import { ProjectGalleryPreview } from "@/components/ProjectGalleryPreview";
import { SectionRailHint } from "@/components/SectionRailHint";
import { normalizeProjectLink } from "@/lib/projectLinks";
import { Project, SectionContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ProjectsSectionProps {
  projects: Project[];
  section: SectionContent;
  galleryEyebrow?: string;
  showTechnology?: boolean;
  caseStudyCta: string;
  browseAllCta: string;
  showBrowseAllCta?: boolean;
  cardLayout?: "sideBySide" | "stacked";
  stackOnMobile?: boolean;
}

function getProjectCardHighlights(highlights: string[], isStackedLayout: boolean) {
  if (isStackedLayout) {
    return highlights;
  }

  return highlights.slice(0, 3);
}

export function ProjectsSection({
  projects,
  section,
  galleryEyebrow = "Mobile Product Views",
  showTechnology = true,
  caseStudyCta,
  browseAllCta,
  showBrowseAllCta = true,
  cardLayout = "sideBySide",
  stackOnMobile = false
}: ProjectsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const projectCopy = [section.description, section.guide].filter(Boolean).join(" ");
  const isStackedLayout = cardLayout === "stacked";

  const handleScrollNext = () => {
    const el = scrollerRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScrollLeft - 15) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: 600, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.section} id="projects">
      <div className={styles.projectsSection}>
        <div className={styles.projectsIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.projectsHeading}>{section.title}</h2>
          {projectCopy ? <p className={styles.projectsCopy}>{projectCopy}</p> : null}
        </div>

        {!isStackedLayout && !stackOnMobile && projects.length > 1 ? (
          <SectionRailHint label="Project snapshots" />
        ) : null}

        <div className={styles.projectsScrollerWrapper}>
          <div ref={scrollerRef} className={`${styles.projectsScroller} ${styles.projectsGrid}`}>
            <div
              className={`${styles.projectsRail} ${
                isStackedLayout
                  ? styles.projectsRailStacked
                  : stackOnMobile
                    ? styles.projectsRailResponsiveStack
                    : styles.projectsRailScrollable
              }`}
            >
            {projects.map((project) => {
              const previewImages = project.images ?? project.gallery ?? [];
              const projectLinks = project.links
                .map(normalizeProjectLink)
                .filter((link) => Boolean(link.href));
              const visibleHighlights = getProjectCardHighlights(
                project.highlights,
                isStackedLayout
              );

              return (
                <article
                  key={project.id}
                  className={`${styles.projectCard} ${styles.projectRailCard} ${
                    isStackedLayout ? styles.projectRailCardStacked : ""
                  }`}
                >
                  <div
                    className={`${styles.projectRailLayout} ${
                      isStackedLayout ? styles.projectRailLayoutStacked : ""
                    }`}
                  >
                    {isStackedLayout ? (
                      <div className={styles.projectRailHeaderStacked}>
                        <div className={styles.projectMeta}>
                          <span>{project.category}</span>
                          <span>{project.period}</span>
                        </div>

                        <h3>{project.name}</h3>
                      </div>
                    ) : null}

                    <div
                      className={`${styles.projectRailMedia} ${
                        isStackedLayout ? styles.projectRailMediaStacked : ""
                      }`}
                    >
                      {previewImages.length ? (
                        <ProjectGalleryPreview
                          gallery={previewImages}
                          eyebrow={project.galleryEyebrow || galleryEyebrow}
                          layout={isStackedLayout ? "grid" : "rail"}
                        />
                      ) : (
                        <div className={styles.projectFallbackVisual}>
                          <span className={styles.projectFallbackLabel}>Project Snapshot</span>
                          <strong>{project.status}</strong>
                          <div className={styles.projectFallbackTags}>
                            {project.technology.slice(0, 4).map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      className={`${styles.projectRailContent} ${
                        isStackedLayout ? styles.projectRailContentStacked : ""
                      }`}
                    >
                      <div className={styles.projectRailBody}>
                        {!isStackedLayout ? (
                          <>
                            <div className={styles.projectMeta}>
                              <span>{project.category}</span>
                              <span>{project.period}</span>
                            </div>

                            <h3>{project.name}</h3>
                          </>
                        ) : null}
                        <p className={styles.projectTagline}>{project.tagline}</p>
                        <p>{project.summary}</p>

                        <ul className={styles.detailList}>
                          {visibleHighlights.map((highlight, index) => (
                            <li
                              key={highlight}
                              className={
                                !isStackedLayout && index === visibleHighlights.length - 1
                                  ? styles.detailListItemClamp
                                  : undefined
                              }
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>

                        {showTechnology ? (
                          <div className={styles.tagRow}>
                            {project.technology.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className={`${styles.linkRow} ${styles.projectRailActions}`}>
                        <Link className={styles.textCta} href={`/projects/${project.id}`}>
                          {caseStudyCta} <span aria-hidden="true">→</span>
                        </Link>
                        {projectLinks.map((link) => (
                          <a
                            key={`${project.id}-${link.kind}-${link.href}`}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {!isStackedLayout && !stackOnMobile && projects.length > 1 && (
          <button
            type="button"
            className={styles.projectsScrollArrow}
            onClick={handleScrollNext}
            aria-label="Scroll projects forward"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

        {showBrowseAllCta ? (
          <div className={styles.sectionActionRow}>
            <Link className={styles.secondaryButton} href="/projects">
              {browseAllCta}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

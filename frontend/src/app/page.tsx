import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PlanningShowcaseSection } from "@/components/PlanningShowcaseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { getSiteContent } from "@/lib/api";
import styles from "@/components/portfolio.module.css";


export default async function HomePage() {
  const content = await getSiteContent();
  const { sections } = content;
  const sectionThoughts = {
    experience: "Strong delivery usually starts with clear ownership, steady systems, and decisions teams can build on.",
    about: "The strongest product systems stay readable long before they get complex."
  };

  const stats = [
    { label: "Years of experience", value: "3+" },
    { label: "Detailed project pages", value: String(content.projects.length) },
    { label: "Core capability groups", value: String(content.profile.skillGroups.length) }
  ];

  return (
    <>
      <Header
        currentPath="/"
        homeLabel={content.ui.headerHomeLabel}
        brandCaption={content.ui.headerBrandCaption}
        ctaLabel={content.ui.headerCta}
        drawerFormUi={content.ui.footer}
      />
      <main className="pageShell">
        <div className={styles.heroBand}>
          <div className={styles.contentContainer}>
            <Hero
              profile={content.profile}
              aboutBio={sections.about.bio ?? []}
              stats={stats}
              ui={content.ui.homeHero}
              skillGroups={content.profile.skillGroups}
            />
          </div>
        </div>

        <div className={styles.sectionBand}>
          <div className={styles.contentContainer}>
            <div className={styles.sectionThoughtStrip}>
              <span className={styles.sectionThoughtEyebrow}>Delivery Thinking</span>
              <div className={styles.sectionThoughtSingleQuote}>
                <blockquote className={styles.thoughtQuote}>
                  <span className={styles.quoteText}>“Simple things should be simple, complex things should be possible.”</span>
                  <cite className={styles.quoteAuthor}>— Alan Kay</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sectionBand}>
          <div className={styles.contentContainer}>
            <ExperienceSection experiences={content.experiences} section={sections.experience} />
          </div>
        </div>

        <div className={`${styles.sectionBand} ${styles.highlightBand}`}>
          <div className={styles.contentContainer}>
            <div className={styles.planningProjectsStack}>
              <PlanningShowcaseSection
                items={content.planningShowcase}
                ui={content.ui.planningSection}
                sectionIndex="02"
                sectionLabel="Planning"
              />

              <div className={styles.sectionThoughtStrip} style={{ margin: "2rem auto" }}>
                <span className={styles.sectionThoughtEyebrow}>Build Thinking</span>
                <div className={styles.sectionThoughtSingleQuote}>
                  <blockquote className={styles.thoughtQuote}>
                    <span className={styles.quoteText}>“Make it work, make it right, make it fast.”</span>
                    <cite className={styles.quoteAuthor}>— Kent Beck</cite>
                  </blockquote>
                </div>
              </div>

              <ProjectsSection
                projects={content.projects}
                section={sections.projects}
                galleryEyebrow={content.ui.projectsSection.galleryEyebrow}
                showTechnology={false}
                caseStudyCta={content.ui.projectsSection.caseStudyCta}
                browseAllCta={content.ui.projectsSection.browseAllCta}
              />
            </div>
          </div>
        </div>

        <div className={styles.sectionBand}>
          <div className={styles.contentContainer}>
            <div className={styles.sectionThoughtStrip}>
              <span className={styles.sectionThoughtEyebrow}>Code Thinking</span>
              <div className={styles.sectionThoughtSingleQuote}>
                <blockquote className={styles.thoughtQuote}>
                  <span className={styles.quoteText}>“Any fool can write code that a computer can understand. Good programmers write code that humans can understand.”</span>
                  <cite className={styles.quoteAuthor}>— Martin Fowler</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.sectionBand} ${styles.contactBand}`}>
          <div className={styles.contentContainer}>
            <Footer
              profile={content.profile}
              section={sections.contact}
              sections={sections}
              ui={content.ui.footer}
              homeLabel={content.ui.headerHomeLabel}
            />
          </div>
        </div>
      </main>
    </>
  );
}

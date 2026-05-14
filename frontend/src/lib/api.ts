import { Education, Profile, Project, SectionContent, SiteContent, SiteSections, SiteUiContent } from "@/types/portfolio";
import { fallbackPortfolio } from "@/data/fallbackPortfolio";

const API_URL =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.warn(`Using fallback data because request failed for ${path}.`, error);
    return fallback;
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  return fetchJson("/api/site-content", fallbackPortfolio);
}

export async function getUiShell(): Promise<{
  ui: SiteUiContent;
  sections: SiteSections;
  profile: Profile;
}> {
  return fetchJson("/api/ui", {
    ui: fallbackPortfolio.ui,
    sections: fallbackPortfolio.sections,
    profile: fallbackPortfolio.profile
  });
}

export async function getAboutSectionData(): Promise<{
  section: SectionContent;
}> {
  return fetchJson("/api/sections/about", {
    section: fallbackPortfolio.sections.about
  });
}

export async function getExperienceSectionData(): Promise<{
  section: SectionContent;
  experiences: SiteContent["experiences"];
}> {
  return fetchJson("/api/sections/experience", {
    section: fallbackPortfolio.sections.experience,
    experiences: fallbackPortfolio.experiences
  });
}

export async function getProjectsSectionData(): Promise<{
  section: SectionContent;
  projects: Project[];
}> {
  return fetchJson("/api/sections/projects", {
    section: fallbackPortfolio.sections.projects,
    projects: fallbackPortfolio.projects
  });
}

export async function getContactSectionData(): Promise<{
  section: SectionContent;
  profile: Profile;
  education: Education[];
}> {
  return fetchJson("/api/sections/contact", {
    section: fallbackPortfolio.sections.contact,
    profile: fallbackPortfolio.profile,
    education: fallbackPortfolio.education
  });
}

export async function getProjectById(id: string): Promise<Project | null> {
  return fetchJson(`/api/projects/${id}`, fallbackPortfolio.projects.find((project) => project.id === id) ?? null);
}

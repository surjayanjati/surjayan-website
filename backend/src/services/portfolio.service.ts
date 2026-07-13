import { portfolioData } from "../data/portfolio.data";
import { SiteContent } from "../models/portfolio.model";
import { portfolioRepository } from "../storage/portfolio.repository";
import { normalizeProjectLink } from "../utils/project-links";

function normalizeSiteContent(content: SiteContent): SiteContent {
  const next = structuredClone(content) as SiteContent & {
    projects: Array<SiteContent["projects"][number] & { services?: string[] }>;
    ui: SiteContent["ui"] & {
      projectDetail: SiteContent["ui"]["projectDetail"] & { servicesLabel?: string };
    };
  };

  next.projects = next.projects.map((project) => {
    const projectCopy = {
      ...project
    } as SiteContent["projects"][number] & { services?: string[] };

    projectCopy.images = projectCopy.images ?? projectCopy.gallery ?? [];
    projectCopy.architectureGallery = projectCopy.architectureGallery ?? [];
    projectCopy.links = (projectCopy.links ?? []).map(normalizeProjectLink);

    delete projectCopy.services;
    return projectCopy;
  });

  next.planningShowcase =
    next.planningShowcase && next.planningShowcase.length
      ? next.planningShowcase
      : portfolioData.planningShowcase;

  next.sections.experience.index = "00";
  next.sections.about.index = "01";
  next.sections.projects.index = "03";
  next.sections.skills.index = "05";
  next.sections.contact.index = "04";
  next.ui.projectsSection.galleryEyebrow =
    next.ui.projectsSection.galleryEyebrow || "Mobile Product Views";
  next.ui.planningSection = next.ui.planningSection ?? portfolioData.ui.planningSection;
  next.ui.headerBrandCaption = "Full-stack developer";
  next.ui.headerCta = "Let's Talk";

  delete next.ui.projectDetail.servicesLabel;

  return next;
}

class PortfolioService {
  async getSiteContent() {
    return normalizeSiteContent((await portfolioRepository.getSiteContent()) ?? portfolioData);
  }

  async getUi() {
    const content = await this.getSiteContent();

    return {
      ui: content.ui,
      sections: content.sections,
      profile: content.profile
    };
  }

  async getProfile() {
    return (await this.getSiteContent()).profile;
  }

  async getAboutSection() {
    const content = await this.getSiteContent();

    return {
      section: content.sections.about
    };
  }

  async getExperiences() {
    return (await this.getSiteContent()).experiences;
  }

  async getExperienceSection() {
    const content = await this.getSiteContent();

    return {
      section: content.sections.experience,
      experiences: content.experiences
    };
  }

  async getProjects() {
    return (await this.getSiteContent()).projects;
  }

  async getProjectsSection() {
    const content = await this.getSiteContent();

    return {
      section: content.sections.projects,
      projects: content.projects
    };
  }

  async getProjectById(id: string) {
    const content = await this.getSiteContent();
    return content.projects.find((project) => project.id === id) ?? null;
  }

  async getSkills() {
    return (await this.getSiteContent()).profile.skillGroups;
  }

  async getEducation() {
    return (await this.getSiteContent()).education;
  }

  async getContactSection() {
    const content = await this.getSiteContent();

    return {
      section: content.sections.contact,
      profile: content.profile,
      education: content.education
    };
  }

  async updateSiteContent(content: SiteContent) {
    const normalizedContent = normalizeSiteContent(content);
    await portfolioRepository.upsertSiteContent(normalizedContent);
    return normalizedContent;
  }
}

export const portfolioService = new PortfolioService();

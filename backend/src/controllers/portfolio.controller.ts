import { NextFunction, Request, Response } from "express";
import { SiteContent } from "../models/portfolio.model";
import { contactService } from "../services/contact.service";
import { adminAuthService } from "../services/admin-auth.service";
import { mediaStorageService } from "../services/media-storage.service";
import { portfolioService } from "../services/portfolio.service";
import { env } from "../config/env";
import { createHttpError } from "../utils/http-error";
import { validateSiteContent } from "../utils/validate-site-content";

class PortfolioController {
  private parseBase64Payload(dataUrl: string) {
    const match = dataUrl.match(/^data:(.+);base64,(.+)$/);

    if (!match) {
      throw createHttpError(400, "Invalid image payload.");
    }

    return {
      contentType: match[1],
      buffer: Buffer.from(match[2], "base64")
    };
  }

  getHealth(_req: Request, res: Response) {
    res.json({
      status: "ok",
      service: "portfolio-backend"
    });
  }

  async getSiteContent(_req: Request, res: Response) {
    res.json(await portfolioService.getSiteContent());
  }

  async getUi(_req: Request, res: Response) {
    res.json(await portfolioService.getUi());
  }

  async getProfile(_req: Request, res: Response) {
    res.json(await portfolioService.getProfile());
  }

  async getAboutSection(_req: Request, res: Response) {
    res.json(await portfolioService.getAboutSection());
  }

  async getExperiences(_req: Request, res: Response) {
    res.json(await portfolioService.getExperiences());
  }

  async getExperienceSection(_req: Request, res: Response) {
    res.json(await portfolioService.getExperienceSection());
  }

  async getProjects(_req: Request, res: Response) {
    res.json(await portfolioService.getProjects());
  }

  async getProjectsSection(_req: Request, res: Response) {
    res.json(await portfolioService.getProjectsSection());
  }

  async getProjectById(req: Request, res: Response) {
    const project = await portfolioService.getProjectById(req.params.id);

    if (!project) {
      res.status(404).json({
        message: "Project not found"
      });
      return;
    }

    res.json(project);
  }

  async getSkills(_req: Request, res: Response) {
    res.json(await portfolioService.getSkills());
  }

  async getEducation(_req: Request, res: Response) {
    res.json(await portfolioService.getEducation());
  }

  async getContactSection(_req: Request, res: Response) {
    res.json(await portfolioService.getContactSection());
  }

  async submitContactQuery(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await contactService.submitQuery(req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async loginAdmin(req: Request, res: Response) {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };
    const token = adminAuthService.login(email, password);

    res.json({
      token,
      email: adminAuthService.getAdminEmail()
    });
  }

  async getAdminSiteContent(_req: Request, res: Response) {
    res.json({
      content: await portfolioService.getSiteContent()
    });
  }

  async updateAdminSiteContent(req: Request, res: Response) {
    const content = req.body as SiteContent;
    validateSiteContent(content);

    const updated = await portfolioService.updateSiteContent(content);

    res.json({
      success: true,
      content: updated
    });
  }

  async uploadAdminProjectImage(req: Request, res: Response) {
    const { projectId, fileName, imageData } = req.body as {
      projectId?: string;
      fileName?: string;
      imageData?: string;
    };

    if (!projectId?.trim()) {
      throw createHttpError(400, "Project ID is required.");
    }

    if (!fileName?.trim()) {
      throw createHttpError(400, "File name is required.");
    }

    if (!imageData?.trim()) {
      throw createHttpError(400, "Image data is required.");
    }

    const { buffer, contentType } = this.parseBase64Payload(imageData);
    const maxBytes = env.uploadMaxFileSizeMb * 1024 * 1024;

    if (buffer.byteLength > maxBytes) {
      throw createHttpError(
        400,
        `Image is too large. Max size is ${env.uploadMaxFileSizeMb}MB.`
      );
    }

    if (!contentType.startsWith("image/")) {
      throw createHttpError(400, "Only image uploads are supported.");
    }

    const uploaded = await mediaStorageService.uploadProjectImage({
      projectId,
      fileName,
      contentType,
      buffer
    });

    res.status(201).json({
      success: true,
      url: uploaded.url
    });
  }
}

export const portfolioController = new PortfolioController();

import { NextFunction, Request, RequestHandler, Response, Router } from "express";
import { requireAdminAuth } from "../middleware/admin-auth.middleware";
import { portfolioController } from "../controllers/portfolio.controller";

export const portfolioRouter = Router();

const asyncRoute =
  (handler: (req: Request, res: Response, next: NextFunction) => Promise<unknown> | unknown): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };

portfolioRouter.get("/health", (req, res) => portfolioController.getHealth(req, res));
portfolioRouter.get("/site-content", asyncRoute((req, res) => portfolioController.getSiteContent(req, res)));
portfolioRouter.get("/ui", asyncRoute((req, res) => portfolioController.getUi(req, res)));
portfolioRouter.get("/profile", asyncRoute((req, res) => portfolioController.getProfile(req, res)));
portfolioRouter.get("/sections/about", asyncRoute((req, res) => portfolioController.getAboutSection(req, res)));
portfolioRouter.get("/experiences", asyncRoute((req, res) => portfolioController.getExperiences(req, res)));
portfolioRouter.get(
  "/sections/experience",
  asyncRoute((req, res) => portfolioController.getExperienceSection(req, res))
);
portfolioRouter.get("/projects", asyncRoute((req, res) => portfolioController.getProjects(req, res)));
portfolioRouter.get(
  "/sections/projects",
  asyncRoute((req, res) => portfolioController.getProjectsSection(req, res))
);
portfolioRouter.get("/projects/:id", asyncRoute((req, res) => portfolioController.getProjectById(req, res)));
portfolioRouter.get("/skills", asyncRoute((req, res) => portfolioController.getSkills(req, res)));
portfolioRouter.get("/education", asyncRoute((req, res) => portfolioController.getEducation(req, res)));
portfolioRouter.get(
  "/sections/contact",
  asyncRoute((req, res) => portfolioController.getContactSection(req, res))
);
portfolioRouter.post(
  "/contact-query",
  asyncRoute((req, res, next) => portfolioController.submitContactQuery(req, res, next))
);
portfolioRouter.post("/admin/login", asyncRoute((req, res) => portfolioController.loginAdmin(req, res)));
portfolioRouter.get(
  "/admin/site-content",
  requireAdminAuth,
  asyncRoute((req, res) => portfolioController.getAdminSiteContent(req, res))
);
portfolioRouter.put(
  "/admin/site-content",
  requireAdminAuth,
  asyncRoute((req, res) => portfolioController.updateAdminSiteContent(req, res))
);
portfolioRouter.post(
  "/admin/project-images/upload",
  requireAdminAuth,
  asyncRoute((req, res) => portfolioController.uploadAdminProjectImage(req, res))
);

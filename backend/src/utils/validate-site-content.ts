import { SiteContent } from "../models/portfolio.model";
import { createHttpError } from "./http-error";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateSiteContent(content: unknown): asserts content is SiteContent {
  if (!isRecord(content)) {
    throw createHttpError(400, "Invalid site content payload.");
  }

  const requiredObjectKeys = ["profile", "sections", "ui"] as const;
  const requiredArrayKeys = [
    "experiences",
    "projects",
    "planningShowcase",
    "skillGroups",
    "education"
  ] as const;

  for (const key of requiredObjectKeys) {
    if (!isRecord(content[key])) {
      throw createHttpError(400, `Invalid site content payload: ${key} is required.`);
    }
  }

  for (const key of requiredArrayKeys) {
    if (!Array.isArray(content[key])) {
      throw createHttpError(400, `Invalid site content payload: ${key} must be an array.`);
    }
  }
}

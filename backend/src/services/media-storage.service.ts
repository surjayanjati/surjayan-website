import { Buffer } from "buffer";
import { env } from "../config/env";
import { createHttpError } from "../utils/http-error";

interface UploadProjectImageInput {
  projectId: string;
  fileName: string;
  contentType: string;
  buffer: Buffer;
}

function sanitizeSegment(value: string, fallback: string) {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9/_-]+/g, "-")
    .replace(/\/+/g, "/")
    .replace(/^-+|-+$/g, "");

  return normalized || fallback;
}

class MediaStorageService {
  private get isConfigured() {
    return Boolean(env.cloudinaryCloudName && env.cloudinaryApiKey && env.cloudinaryApiSecret);
  }

  async uploadProjectImage(input: UploadProjectImageInput) {
    if (!this.isConfigured) {
      throw createHttpError(
        500,
        "Media storage is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
      );
    }

    const uploadUrl = `https://api.cloudinary.com/v1_1/${env.cloudinaryCloudName}/image/upload`;
    const folder = sanitizeSegment(`${env.cloudinaryFolder}/${input.projectId}`, "surjayan/projects/project");
    const publicId = sanitizeSegment(input.fileName.replace(/\.[^.]+$/, ""), "image");
    const formData = new FormData();
    const authHeader = Buffer.from(
      `${env.cloudinaryApiKey}:${env.cloudinaryApiSecret}`,
      "utf8"
    ).toString("base64");

    formData.set("file", new Blob([new Uint8Array(input.buffer)], { type: input.contentType }), input.fileName);
    formData.set("folder", folder);
    formData.set("public_id", `${Date.now()}-${publicId}`);
    formData.set("resource_type", "image");

    const response = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`
      },
      body: formData
    });

    const payload = (await response.json()) as {
      secure_url?: string;
      error?: { message?: string };
    };

    if (!response.ok || !payload.secure_url) {
      throw createHttpError(
        502,
        payload.error?.message || `Media upload failed with status ${response.status}.`
      );
    }

    return {
      url: payload.secure_url
    };
  }
}

export const mediaStorageService = new MediaStorageService();

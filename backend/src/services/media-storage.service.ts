import { Buffer } from "buffer";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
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
  private s3Client: S3Client | null = null;

  private getClient() {
    if (this.s3Client) {
      return this.s3Client;
    }

    if (!env.s3Endpoint || !env.s3AccessKeyId || !env.s3SecretAccessKey) {
      throw createHttpError(
        500,
        "Media storage is not configured. Set S3_ENDPOINT, S3_ACCESS_KEY_ID, and S3_SECRET_ACCESS_KEY."
      );
    }

    this.s3Client = new S3Client({
      region: env.s3Region,
      endpoint: env.s3Endpoint,
      credentials: {
        accessKeyId: env.s3AccessKeyId,
        secretAccessKey: env.s3SecretAccessKey
      },
      // Force path style is recommended for Supabase/MinIO or generic S3 endpoints depending on configuration,
      // but let's keep it default as undefined unless required.
      forcePathStyle: true
    });

    return this.s3Client;
  }

  async uploadProjectImage(input: UploadProjectImageInput) {
    const client = this.getClient();

    const folder = sanitizeSegment(`projects/${input.projectId}`, "projects/project");
    const nameWithoutExt = input.fileName.replace(/\.[^.]+$/, "");
    const ext = input.fileName.slice(nameWithoutExt.length);
    const sanitizedName = sanitizeSegment(nameWithoutExt, "image");
    
    // Key will be: projects/project-id/123456789-image-name.jpg
    const key = `${folder}/${Date.now()}-${sanitizedName}${ext}`;

    try {
      const command = new PutObjectCommand({
        Bucket: env.s3BucketName,
        Key: key,
        Body: input.buffer,
        ContentType: input.contentType,
        CacheControl: "public, max-age=31536000, immutable"
      });

      await client.send(command);

      const publicBaseUrl = env.s3PublicUrl.endsWith("/") ? env.s3PublicUrl.slice(0, -1) : env.s3PublicUrl;
      return {
        url: `${publicBaseUrl}/${key}`
      };
    } catch (error) {
      console.error("Failed to upload image to S3 storage:", error);
      throw createHttpError(502, error instanceof Error ? error.message : "Media upload failed.");
    }
  }
}

export const mediaStorageService = new MediaStorageService();


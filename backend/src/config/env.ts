import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

const backendEnvPathCandidates = [
  path.resolve(process.cwd(), ".env"),
  path.resolve(process.cwd(), "backend/.env")
];
const backendEnvPath = backendEnvPathCandidates.find((candidate) => fs.existsSync(candidate));

dotenv.config(backendEnvPath ? { path: backendEnvPath } : undefined);

function getDefaultClientUrls() {
  if (process.env.NODE_ENV !== "development") {
    return ["http://localhost:3000"];
  }

  return Array.from({ length: 10 }, (_, index) => 3000 + index).flatMap((port) => [
    `http://localhost:${port}`,
    `http://127.0.0.1:${port}`
  ]);
}

function getClientUrls() {
  const configured = (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (process.env.NODE_ENV !== "development") {
    return configured.length ? configured : ["http://localhost:3000"];
  }

  return Array.from(new Set([...configured, ...getDefaultClientUrls()]));
}

const clientUrls = getClientUrls();

function requireInProduction(name: string, value: string | undefined) {
  const normalized = value?.trim() ?? "";

  if (process.env.NODE_ENV === "production" && !normalized) {
    throw new Error(`${name} is required when NODE_ENV=production.`);
  }

  return normalized;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 5001),
  clientUrls,
  contactEmail: process.env.CONTACT_EMAIL ?? "surjojati@gmail.com",
  mongodbUri: requireInProduction("MONGODB_URI", process.env.MONGODB_URI),
  mongodbDbName: process.env.MONGODB_DB_NAME ?? "surjayan",
  adminEmail: requireInProduction("ADMIN_EMAIL", process.env.ADMIN_EMAIL) || "admin@localhost",
  adminPassword: requireInProduction("ADMIN_PASSWORD", process.env.ADMIN_PASSWORD) || "development-only",
  adminTokenSecret:
    requireInProduction("ADMIN_TOKEN_SECRET", process.env.ADMIN_TOKEN_SECRET) || "development-only-secret",
  uploadMaxFileSizeMb: Number(process.env.UPLOAD_MAX_FILE_SIZE_MB ?? 8),
  s3Endpoint: requireInProduction("S3_ENDPOINT", process.env.S3_ENDPOINT) || "development-only-endpoint",
  s3Region: process.env.S3_REGION ?? "ap-northeast-2",
  s3AccessKeyId: requireInProduction("S3_ACCESS_KEY_ID", process.env.S3_ACCESS_KEY_ID) || "development-only-key",
  s3SecretAccessKey:
    requireInProduction("S3_SECRET_ACCESS_KEY", process.env.S3_SECRET_ACCESS_KEY) || "development-only-secret",
  s3BucketName: process.env.S3_BUCKET_NAME ?? "portfolio",
  s3PublicUrl: requireInProduction("S3_PUBLIC_URL", process.env.S3_PUBLIC_URL) || "http://localhost:5001"
};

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

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 5001),
  clientUrls,
  contactEmail: process.env.CONTACT_EMAIL ?? "surjojati@gmail.com",
  mongodbUri: process.env.MONGODB_URI ?? "",
  mongodbDbName: process.env.MONGODB_DB_NAME ?? "surjayan",
  adminEmail: process.env.ADMIN_EMAIL ?? "surjojati@gmial.com",
  adminPassword: process.env.ADMIN_PASSWORD ?? "darkknight@0007",
  adminTokenSecret: process.env.ADMIN_TOKEN_SECRET ?? "surjayan-admin-secret",
  uploadMaxFileSizeMb: Number(process.env.UPLOAD_MAX_FILE_SIZE_MB ?? 8),
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME ?? "",
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY ?? "",
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET ?? "",
  cloudinaryFolder: process.env.CLOUDINARY_FOLDER ?? "surjayan/projects"
};

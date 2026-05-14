import dotenv from "dotenv";

dotenv.config();

const clientUrls = (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "http://localhost:3000")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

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

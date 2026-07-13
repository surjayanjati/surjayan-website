import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config();

const s3Client = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
  },
  forcePathStyle: true,
});

const bucketName = process.env.S3_BUCKET_NAME || "portfolio";
const publicUrl = process.env.S3_PUBLIC_URL || "";

async function uploadFile(localPath: string, s3Key: string) {
  const fileContent = fs.readFileSync(localPath);
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: s3Key,
    Body: fileContent,
    ContentType: "image/jpeg",
  });

  await s3Client.send(command);
  const fileUrl = `${publicUrl}/${s3Key}`;
  console.log(`Uploaded ${localPath} -> ${fileUrl}`);
  return fileUrl;
}

async function main() {
  const baseDir = "/Users/surjayanjati/.gemini/antigravity-ide/brain/d25cb6fd-b678-400c-b494-4e6a2dfd0b27";
  const filesToUpload = [
    { local: "media__1783942890321.jpg", key: "reshape-multimodal.jpg" },
    { local: "media__1783942890367.jpg", key: "ai-weekly-report-flow.jpg" }
  ];

  for (const file of filesToUpload) {
    const fullPath = path.join(baseDir, file.local);
    if (fs.existsSync(fullPath)) {
      await uploadFile(fullPath, file.key);
    } else {
      console.error(`File does not exist: ${fullPath}`);
    }
  }
}

main().catch(err => {
  console.error("Upload failed", err);
});

import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";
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

async function main() {
  console.log("Listing buckets using endpoint:", process.env.S3_ENDPOINT);
  const command = new ListBucketsCommand({});
  const response = await s3Client.send(command);
  console.log("Buckets:", response.Buckets);
}

main().catch(err => {
  console.error("List buckets failed:", err);
});

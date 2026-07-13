import { createApp } from "../src/app";
import { connectToDatabase } from "../src/storage/mongo";
import { env } from "../src/config/env";

const app = createApp();

let isConnected = false;
app.use(async (req, res, next) => {
  if (!isConnected) {
    try {
      await connectToDatabase();
      isConnected = true;
    } catch (error) {
      if (env.nodeEnv === "production") {
        console.error("Failed to connect to MongoDB in Serverless context:", error);
        return next(error);
      }
      console.warn("MongoDB is unavailable. Starting serverless backend with bundled content only.", error);
    }
  }
  next();
});

export default app;

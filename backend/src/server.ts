import { createApp } from "./app";
import { env } from "./config/env";
import { connectToDatabase } from "./storage/mongo";

const app = createApp();

async function start() {
  try {
    await connectToDatabase();
  } catch (error) {
    if (env.nodeEnv === "production") {
      throw error;
    }

    console.warn("MongoDB is unavailable. Starting backend with bundled content only.", error);
  }

  app.listen(env.port, () => {
    console.log(`Portfolio backend running on port ${env.port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});

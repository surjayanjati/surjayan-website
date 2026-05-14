import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";
import { portfolioRouter } from "./routes/portfolio.routes";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.clientUrls.includes(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error("Origin not allowed by CORS."));
      }
    })
  );
  app.use(
    express.json({
      limit: `${env.uploadMaxFileSizeMb + 2}mb`
    })
  );

  app.use("/api", portfolioRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

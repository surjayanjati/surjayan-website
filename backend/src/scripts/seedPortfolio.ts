import { portfolioData } from "../data/portfolio.data";
import { env } from "../config/env";
import { closeDatabase, connectToDatabase } from "../storage/mongo";
import { portfolioRepository } from "../storage/portfolio.repository";

async function seed() {
  await connectToDatabase();
  await portfolioRepository.upsertSiteContent(portfolioData);

  console.log(
    `Seeded portfolio content into database "${env.mongodbDbName}" using the primary site content document.`
  );

  await closeDatabase();
}

seed().catch((error) => {
  console.error("Failed to seed portfolio data", error);
  process.exit(1);
});

import { SiteContent } from "../models/portfolio.model";
import { getCollection } from "./mongo";

const SITE_CONTENT_COLLECTION = "site_content";
const SITE_CONTENT_ID = "primary";

type SiteContentDocument = SiteContent & {
  _id: string;
  updatedAt: string;
};

class PortfolioRepository {
  async getSiteContent(): Promise<SiteContent | null> {
    try {
      const collection = await getCollection<SiteContentDocument>(SITE_CONTENT_COLLECTION);
      const document = await collection.findOne({ _id: SITE_CONTENT_ID });

      if (!document) {
        return null;
      }

      const { _id, updatedAt, ...content } = document;
      void _id;
      void updatedAt;

      return content;
    } catch (error) {
      console.warn("Falling back to bundled site content because MongoDB is unavailable.", error);
      return null;
    }
  }

  async upsertSiteContent(content: SiteContent) {
    const collection = await getCollection<SiteContentDocument>(SITE_CONTENT_COLLECTION);

    await collection.updateOne(
      { _id: SITE_CONTENT_ID },
      {
        $set: {
          ...content,
          updatedAt: new Date().toISOString()
        }
      },
      { upsert: true }
    );
  }
}

export const portfolioRepository = new PortfolioRepository();

import { Collection, Db, Document, MongoClient } from "mongodb";
import { env } from "../config/env";

let client: MongoClient | null = null;
let dbInstance: Db | null = null;

function getRequiredMongoUri() {
  if (!env.mongodbUri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  return env.mongodbUri;
}

export async function connectToDatabase() {
  if (dbInstance) {
    return dbInstance;
  }

  client = new MongoClient(getRequiredMongoUri());
  await client.connect();
  dbInstance = client.db(env.mongodbDbName);

  return dbInstance;
}

export async function getDb() {
  return dbInstance ?? connectToDatabase();
}

export async function getCollection<TSchema extends Document>(name: string): Promise<Collection<TSchema>> {
  const db = await getDb();
  return db.collection<TSchema>(name);
}

export async function closeDatabase() {
  if (!client) {
    return;
  }

  await client.close();
  client = null;
  dbInstance = null;
}

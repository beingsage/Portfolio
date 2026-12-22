import "server-only";
import { MongoClient, type Db } from "mongodb";

const pool = globalThis as typeof globalThis & { portfolioDb?: Promise<Db> };

async function connect(uri: string) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 4000, maxPoolSize: 10 });
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || undefined);
    await Promise.all([
      db.collection("bookmarks").createIndex({ public: 1, _id: -1 }),
      db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      db.collection("visits").createIndex({ at: 1 }, { expireAfterSeconds: 30 * 86400 }),
    ]);
    return db;
  } catch (error) {
    await client.close();
    throw error;
  }
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MongoDB is not configured");
  pool.portfolioDb ??= connect(uri).catch((error) => {
    delete pool.portfolioDb;
    throw error;
  });
  return pool.portfolioDb;
}

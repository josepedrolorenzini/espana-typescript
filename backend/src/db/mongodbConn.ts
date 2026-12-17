
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGODB_URL;

if (!mongoUrl) {
  throw new Error("MONGODB_URL is not defined");
}

export const client = new MongoClient(mongoUrl);

export async function connectDB() {
  try {
    await client.connect();

    console.log("✅ Connected to MongoDB");

    // Get current database
    const db = client.db();

    console.log("📦 Current database:", db.databaseName);

    // List all available databases
    const admin     = client.db().admin();
    const databases = await admin.listDatabases();

    console.log("📚 Available databases:");
    databases.databases.forEach((database) => {
      console.log(` - ${database.name}`);
    });

    return db;

  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

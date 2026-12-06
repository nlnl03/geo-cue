import "dotenv/config";
import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

try {
  await client.connect();
  await client.db("admin").command({ ping: 1 });
  console.log("Pinged your deployment. You successfully connected to MongoDB!");
} catch (err) {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1); // עוצר את השרת אם החיבור נכשל
}

const db = client.db("geo_cue");

// מוודא שלא ניתן להירשם פעמיים עם אותו מייל
await db
  .collection("users")
  .createIndexes([{ key: { email: 1 }, unique: true }]);

export default db;

import { MongoClient } from "mongodb";

let db;
let client;

export async function connectToMongo() {
  if (!db) {
    try {
      client = new MongoClient(process.env.MONGO_URI);
      await client.connect();
      console.log("connected mongodb ...");
      db = client.db("budget");
    } catch (error) {
      return;
    }
    return db;
  }
}

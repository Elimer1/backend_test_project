import { MongoClient } from "mongodb";

let db;
let client;

export async function connectToMongo() {
  if (!db) {
    client = new MongoClient(process.env.MONGO_URI);
    console.log(process.env.MONGO_URI);
    await client.connect();
    console.log("connected mongodb ...");
    db = client.db("test");
    return db;
  }
}

export default { connectToMongo };

import { connectToMongo } from "../DB/mongo.js";

const db = await connectToMongo();
export const collection = db.collection("soldier_benefits");

export async function createSoldierBenefit(soldierData) {
  const result = await collection.insertOne(soldierData);
  return soldierData.history[soldierData.history.length - 1];
}

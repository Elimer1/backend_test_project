import { connectToMongo } from "../DB/mongo.js";

const db = await connectToMongo();
export const collection = db.collection("soldier_benefits");

export async function createSoldierBenefit(soldierData, benefitPeriod) {
  const result = await collection.insertOne(soldierData);
  return benefitPeriod;
}

export async function getSoldierBenefits(soldierId) {
  const result = await collection.findOne({ soldierId });
  return result;
}

export async function updateSoldierBenefit(soldierData) {
  const result = await collection.updateOne(
    { soldierId },
    { $set: { ...soldierData } },
  );
  return result;
}

// import { MongoClient } from "mongodb";

// const client = new MongoClient(process.env.MONGO_URI);
// console.log(process.env.MONGO_URI);
// await client.connect();
// console.log("connected to mongodb ...");
// const db = client.db("my-cluster");

// const collection = db.collection("soldiers");

// export default async function create(data, soldierId) {
//   const {
//     unit,
//     benefitType,
//     details,
//     decisionReason,
//     budgetApproved,
//     startDate,
//   } = data;

//   const benefitPeriod = {
//     startDate,
//     decisionReason,
//     budgetApproved,
//     benefitType,
//     details,
//   };

//   const history = { BenefitPeriod: [benefitPeriod] };

//   const soldierData = {
//     soldierId,
//     unit,
//     currentBenefittype: benefitType,
//     history,
//   };

//   const result = await collection.insertOne(data);
//   return result.insertedId;
// }

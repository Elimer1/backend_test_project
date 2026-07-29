import { collection } from "../repositories/soldier_benefits.js";
import { ObjectId } from "mongodb";
import {
  createSoldierBenefit,
  getSoldierBenefits,
} from "../repositories/soldier_benefits.js";

export async function createSoldierBenefitService(data, id) {
  const soldierId = id;
  const soldier = await collection.findOne({ soldierId });
  if (soldier) {
    const error = new Error("soldier already exists");
    error.status = 409;
    throw error;
  }

  const {
    unit,
    benefitType,
    details,
    decisionReason,
    budgetApproved,
    startDate,
  } = data;

  const benefitPeriod = {
    startDate,
    decisionReason,
    budgetApproved,
    benefitType,
    details,
  };

  const history = { BenefitPeriod: [benefitPeriod] };

  const soldierData = {
    soldierId,
    unit,
    currentBenefitType: benefitType,
    history,
  };
  const result = await createSoldierBenefit(soldierData, benefitPeriod);
  return result;
}

export async function getSoldierBenefitService(soldierId) {
  const soldier = await collection.findOne({ soldierId });
  if (!soldier) {
    const error = new Error("soldier not found");
    error.status = 404;
    throw error;
  }
  const result = await getSoldierBenefits(soldierId);
  return result;
}

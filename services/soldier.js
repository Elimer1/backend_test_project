import { collection } from "../repositories/soldier_benefits.js";
import { ObjectId } from "mongodb";
import {
  createSoldierBenefit,
  getSoldierBenefits,
  updateSoldierBenefit,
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
  console.log(benefitPeriod);
  return benefitPeriod;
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

export async function updateSoldierBenefitService(soldierData, soldierId) {
  const soldier = await collection.findOne({ soldierId });
  if (!soldier) {
    const error = new Error("soldier to update not found");
    error.status = 404;
    throw error;
  }

  const { benefitType, details, decisionReason, budgetApproved, decisionDate } =
    soldierData;

  const endDate = new Date().toISOString();
  const startDate = decisionDate || endDate;
  const newPeriod = {
    startDate,
    decisionReason,
    budgetApproved,
    benefitType,
    details,
  };
  const benefitPeriods = soldier.history.BenefitPeriod;
  for (const period of benefitPeriods) {
    if (!period.endDate) {
      console.log("success");
      period.endDate = endDate;
      break;
    }
  }
  soldier.history.BenefitPeriod.push(newPeriod);
  const dataToUpdate = {
    currentBenefitType: benefitType,
    history: soldier.history,
  };

  const result = await updateSoldierBenefit(dataToUpdate, soldierId);
  return benefitPeriods;
}

import { collection } from "../repositories/soldier_benefits.js";
import { ObjectId } from "mongodb";
import { createSoldierBenefit } from "../repositories/soldier_benefits.js";

export async function createSoldierBenefitService(data, id) {
  const {
    unit,
    benefitType,
    details,
    decisionReason,
    budgetApproved,
    startDate,
  } = data;
  const soldierId = ObjectId(id);
  const soldier = await collection.findOne({ soldierId });
  const benefitPeriod = {
    startDate,
    decisionReason,
    budgetApproved,
    benefitType,
    details,
  };
  let history;
  if (soldier) {
    history = { BenefitPeriod: soldier.history.BenefitPeriod };
    if (!history.BenefitPeriod[history.BenefitPeriod.length - 1].endDate) {
      const error = new Error("soldier already has active allowance");
      error.status = 409;
      throw error;
    }
    history.BenefitPeriod.push(benefitPeriod);
  } else {
    history = { BenefitPeriod: [benefitPeriod] };
  }

  const soldierData = {
    soldierId,
    unit,
    currentBenefittype: benefitType,
    history,
  };
  createSoldierBenefit(soldierData);
  return;
}

import { create } from "../repositories/budgetAllocation.js";

export async function createBudgetService(budgetData) {
  const { unit, benefitType, month, allocatedAmount } = budgetData;
  const data = await create(budgetData);
}

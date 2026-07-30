import { create, getBudget } from "../repositories/budgetAllocation.js";

export async function createBudgetService(budgetData) {
  const { unit, benefitType, month, allocatedAmount } = budgetData;
  const data = await create(budgetData);
  return data;
}

export async function getBudgetService(filter) {
  const { unit, month, benefitType } = filter;
  const data = await getBudget({ unit, month, benefitType });
  return data;
}

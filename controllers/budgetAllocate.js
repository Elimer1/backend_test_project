import {
  createBudgetService,
  getBudgetService,
} from "../services/allocationService.js";

export async function createBudget(req, res, next) {
  try {
    const budgetData = req.body;
    const data = await createBudgetService(budgetData);
    return res.status(201).json(data);
  } catch (error) {
    next(error);
  }
}

export async function getBudgetCont(req, res, next) {
  try {
    const filterData = req.params;
    const data = await getBudgetService(filterData);
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
}

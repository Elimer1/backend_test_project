import { Router } from "express";
import { createBudget, getBudgetCont } from "../controllers/budgetAllocate.js";

const route = Router();

route.post("/", createBudget);
route.get("/", getBudgetCont);

export default route;

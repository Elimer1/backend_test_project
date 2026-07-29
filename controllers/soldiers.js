import { createSoldierBenefitService } from "../services/soldier.js";

export async function createSoldierBenefit(req, res, next) {
  try {
    const soldierId = req.params.soldierId;
    const soldierData = req.body;
    const data = await createSoldierBenefitService(soldierId, soldierData);
    res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

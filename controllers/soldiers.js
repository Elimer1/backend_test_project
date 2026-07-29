import { createSoldierBenefitService } from "../services/soldier.js";

export async function createSoldierBenefit(req, res, next) {
  try {
    const soldierId = req.params.soldierId;
    const soldierData = req.body;
    const data = await createSoldierBenefitService(soldierData, soldierId);
    console.log({ controller: data });
    res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

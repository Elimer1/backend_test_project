import {
  createSoldierBenefitService,
  getSoldierBenefitService,
} from "../services/soldier.js";

export async function createSoldierBenefit(req, res, next) {
  try {
    const soldierId = req.params.soldierId;
    const soldierData = req.body;
    const data = await createSoldierBenefitService(soldierData, soldierId);
    return res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

export async function getSoldierBenefit(req, res, next) {
  try {
    const soldierId = req.params.soldierId;
    const data = await getSoldierBenefitService(soldierId);
    return res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
}

import { Router } from "express";
import {
  createSoldierBenefit,
  getSoldierBenefit,
  updateSoldier,
} from "../controllers/soldiers.js";
//import create from "../DB/direct.js";

const route = Router();

route.post("/:soldierId/benefits", createSoldierBenefit);
route.get("/:soldierId/benefits", getSoldierBenefit);
route.patch("/:soldierId/benefits", updateSoldier);

export default route;

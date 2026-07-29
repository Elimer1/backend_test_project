import { Router } from "express";
import * as soldier from "../controllers/soldiers.js";

const route = Router();

route.post("/:soldiersId/benefits", soldier.createSoldierBenefit);

export default route;

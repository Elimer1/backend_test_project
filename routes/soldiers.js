import { Router } from "express";
import * as soldier from "../controllers/soldiers.js";
//import create from "../DB/direct.js";

const route = Router();

route.post("/:soldierId/benefits", soldier.createSoldierBenefit);


export default route;

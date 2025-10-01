import express from "express";
import {GetActivitiesByMosque} from "../controller/activitie_controller.js";
const router = express.Router();
router.get("/get_activities", GetActivitiesByMosque);
export default router;

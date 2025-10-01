
import express from "express";
import { GetPrayerTimes } from "../controller/prayer_controller.js";

const router = express.Router();

router.get("/prayer-times", GetPrayerTimes);

export default router;

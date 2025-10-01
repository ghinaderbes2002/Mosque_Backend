// routes/mosqueRoutes.js

import express from "express";
import {
  GetMosqueRatings,
  GetAllMosquesSimple,
  GetMosquesWithDetails,
  GetFilteredMosques,
  GetNearestMosque,
  GetMosqueById,
  GetHistoricalMosques,
} from "../controller/mosque_controller.js";

const router = express.Router();

router.get("/getMosques", GetAllMosquesSimple);
router.get("/withDetails", GetMosquesWithDetails);
router.get("/get_filtered_mosques", GetFilteredMosques);
router.get("/nearest", GetNearestMosque);
router.get("/getById/:id", GetMosqueById);
router.get("/historical", GetHistoricalMosques);
router.get("/mosques/:id/ratings", GetMosqueRatings);


export default router;

import express from "express";
import {AddRating,GetMosqueRatings,DeleteRating} from "../controller/rating_controller.js";

const router = express.Router();

router.post("/mosques/ratings", AddRating);
// router.get("/mosques/ratings", GetMosqueRatings);
router.get("/mosques/ratings/:id", GetMosqueRatings);

router.delete("/mosques/:ratingId", DeleteRating);

export default router;

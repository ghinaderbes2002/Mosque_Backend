import express from "express";
import { AddMosqueImage ,GetMosqueImagesByMosqueId,DeleteMosqueImage} from "../controller/mosque_images_controller.js"; 
const router = express.Router();
router.post("/add_image", AddMosqueImage);

router.get("/allImageOfMosque", GetMosqueImagesByMosqueId);
router.delete("/deleteImage", DeleteMosqueImage);
export default router;

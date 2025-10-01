import express from "express";
import upload from "../middleware/multer.js";

import {CreateMosque,UpdateMosque,DeleteMosque,AddService,DeleteService,AddActivity,DeleteActivite} from "../controller/admin_controller.js";

const router = express.Router();


router.post("/mosques", upload.array("images", 5), CreateMosque);
router.put("/mosques/:id", UpdateMosque);
router.delete("/mosques/:id", DeleteMosque);
router.post("/add_service", AddService);
router.delete("/delete_service", DeleteService);
router.post("/add_activity", AddActivity);
router.delete("/delete_activite", DeleteActivite);
export default router;

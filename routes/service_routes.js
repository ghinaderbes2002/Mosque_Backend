import express from "express";
import { GetServicesByMosque } from "../controller/service_controller.js";

const router = express.Router();

router.get("/get_services", GetServicesByMosque);

export default router;

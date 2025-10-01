import express from "express";
import { UserRegister, UserLogin, UserProfile} from "../controller/auth/user_auth.js";
const router = express.Router();

router.post("/user_register",UserRegister ).post("/user_login",UserLogin);
router.get("/profile", UserProfile);
export default router;

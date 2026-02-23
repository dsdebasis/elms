import { Router } from "express";
import register from "../controllers/register.js";
import login from "../controllers/login.js";
const router = Router();

router.route("/register").post(register)

router.route("/login").post(login)

// router.route("/logout").post(
    
// )
export default router
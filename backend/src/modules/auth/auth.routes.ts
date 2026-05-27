import { Router } from "express";
import { confirmSignUp, login, register } from "./auth.controller";



const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/confirm-sign-up", confirmSignUp);

export default router;
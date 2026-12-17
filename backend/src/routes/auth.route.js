import express from "express";
const router = express.Router();

import authController from "../controllers/auth.controller.js";

router.get("/login", authController.login);

router.get("/logout", authController.logout);

router.post("/signup", authController.signup);

export default router;
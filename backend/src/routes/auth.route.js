import express from "express";
const router = express.Router();

import authController from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

router.post("/login", authController.login);

router.post("/logout", authController.logout);

router.post("/signup", authController.signup);

router.post("/update-profile", authMiddleware, authController.updateProfile);

router.get("/check", authMiddleware, (req, res) => res.status(200).json(req.user))

export default router;
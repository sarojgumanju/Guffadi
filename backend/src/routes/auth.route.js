import express from "express";
import authController from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import arcjetProtection from "../middlewares/arcject.middleware.js";

const router = express.Router();

router.use(arcjetProtection);

// rate limiting test
// router.get("/test", (req, res) => {
//   res.status(200).json({ success: true, message: "arcjet protection test." });
// });

router.post("/signup", authController.signup);

router.post("/login", authController.login);

router.post("/logout", authController.logout);

router.post("/update-profile", authMiddleware, authController.updateProfile);

router.get("/check", authMiddleware, (req, res) =>
  res.status(200).json(req.user),
);

export default router;

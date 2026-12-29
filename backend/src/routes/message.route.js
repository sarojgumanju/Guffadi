import express from "express";
import messageController from "../controllers/message.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import arcjetProtection from "../middlewares/arcject.middleware.js";

const router = express.Router();
router.use(arcjetProtection, authMiddleware);

router.get("/contacts", messageController.getAllContacts);
router.get("/chats", messageController.getChatPartners);
router.get("/:id", messageController.getMessagesByUserId);

router.post("/send/:id", messageController.sendMessage); 

export default router;
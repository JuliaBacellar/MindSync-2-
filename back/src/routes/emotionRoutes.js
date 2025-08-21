import express from "express";
import { createEmotion, getEmotionsByMonth } from "../controllers/emotionController.js";

const router = express.Router();

router.post("/", createEmotion);   // registrar emoção
router.get("/", getEmotionsByMonth); // buscar emoções por mês/ano

export default router;

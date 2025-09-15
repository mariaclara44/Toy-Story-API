import express from "express"
import { createPersonagens, getAllPersonagens, geTById, personagemDelete, updatePersonagem } from "../controllers/toyStoryControllers.js"

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", geTById);
router.post("/", createPersonagens);
router.delete("/:id", personagemDelete);
router.put("/:id", updatePersonagem);

export default router;
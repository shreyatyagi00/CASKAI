import { Router } from "express";
import {
  getExercises,
  getExercise,
  createExercise,
  updateExercise,
  deleteExercise,
  seedExercises
} from "../controllers/exerciseController";

import { authMiddleware } from "../middleware/auth";

const router = Router();

// PUBLIC ROUTES
router.get("/seed", seedExercises);   // ⚠️ ALWAYS ABOVE :id
router.get("/", getExercises);
router.get("/:id", getExercise);

// PROTECTED ROUTES
router.post("/", authMiddleware, createExercise);
router.put("/:id", authMiddleware, updateExercise);
router.delete("/:id", authMiddleware, deleteExercise);

export default router;
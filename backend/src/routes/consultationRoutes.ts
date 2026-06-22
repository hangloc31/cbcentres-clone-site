import { Router } from "express";
import {
  createConsultation,
  getConsultations,
  getConsultationById,
  updateConsultation,
} from "../controllers/consultationController";

const router = Router();

router.post("/", createConsultation);
router.get("/", getConsultations);
router.get("/:id", getConsultationById);
router.put("/:id", updateConsultation);

export default router;

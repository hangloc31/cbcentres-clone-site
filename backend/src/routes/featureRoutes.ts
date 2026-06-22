import { Router } from "express";
import {
  getFeatures,
  getActiveFeatures,
} from "../controllers/featureController";

const router = Router();

router.get("/", getFeatures);
router.get("/active", getActiveFeatures);

export default router;

import { Router } from "express";
import {
  getBranches,
  getBranchByCity,
  getBranchById,
} from "../controllers/branchController";

const router = Router();

router.get("/", getBranches);
router.get("/city/:city", getBranchByCity);
router.get("/:id", getBranchById);

export default router;

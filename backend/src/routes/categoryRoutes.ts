import { Router } from "express";
import {
  getCategories,
  getCategoryBySlug,
  getCategoryById,
} from "../controllers/categoryController";

const router = Router();

router.get("/", getCategories);
router.get("/slug/:slug", getCategoryBySlug);
router.get("/:id", getCategoryById);

export default router;

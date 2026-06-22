import { Router } from "express";
import {
  getCourses,
  getCourseBySlug,
  getCourseById,
  getFeaturedCourses,
} from "../controllers/courseController";

const router = Router();

router.get("/", getCourses);
router.get("/featured", getFeaturedCourses);
router.get("/slug/:slug", getCourseBySlug);
router.get("/:id", getCourseById);

export default router;

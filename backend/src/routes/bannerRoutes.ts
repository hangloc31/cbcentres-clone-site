import { Router } from "express";
import { getBanners, getActiveBanners } from "../controllers/bannerController";

const router = Router();

router.get("/", getBanners);
router.get("/active", getActiveBanners);

export default router;

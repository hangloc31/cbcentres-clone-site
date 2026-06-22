import { Router } from "express";
import categoryRoutes from "./categoryRoutes";
import courseRoutes from "./courseRoutes";
import branchRoutes from "./branchRoutes";
import consultationRoutes from "./consultationRoutes";
import bannerRoutes from "./bannerRoutes";
import featureRoutes from "./featureRoutes";

const router = Router();

router.use("/categories", categoryRoutes);
router.use("/courses", courseRoutes);
router.use("/branches", branchRoutes);
router.use("/consultations", consultationRoutes);
router.use("/banners", bannerRoutes);
router.use("/features", featureRoutes);

export default router;

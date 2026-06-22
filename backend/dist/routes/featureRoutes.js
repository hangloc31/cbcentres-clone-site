"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const featureController_1 = require("../controllers/featureController");
const router = (0, express_1.Router)();
router.get("/", featureController_1.getFeatures);
router.get("/active", featureController_1.getActiveFeatures);
exports.default = router;

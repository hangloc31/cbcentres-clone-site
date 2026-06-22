"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const branchController_1 = require("../controllers/branchController");
const router = (0, express_1.Router)();
router.get("/", branchController_1.getBranches);
router.get("/city/:city", branchController_1.getBranchByCity);
router.get("/:id", branchController_1.getBranchById);
exports.default = router;

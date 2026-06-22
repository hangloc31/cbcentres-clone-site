"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categoryController_1 = require("../controllers/categoryController");
const router = (0, express_1.Router)();
router.get("/", categoryController_1.getCategories);
router.get("/slug/:slug", categoryController_1.getCategoryBySlug);
router.get("/:id", categoryController_1.getCategoryById);
exports.default = router;

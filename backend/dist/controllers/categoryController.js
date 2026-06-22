"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategoryById = exports.getCategoryBySlug = exports.getCategories = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
            include: {
                _count: {
                    select: { courses: true },
                },
            },
        });
        return res.status(200).json({
            success: true,
            data: categories,
        });
    }
    catch (error) {
        console.error("Error fetching categories:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách danh mục",
        });
    }
};
exports.getCategories = getCategories;
const getCategoryBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const category = await prisma.category.findFirst({
            where: { slug, isActive: true },
            include: {
                courses: {
                    where: { isActive: true },
                    orderBy: { createdAt: "desc" },
                },
            },
        });
        if (!category) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy danh mục",
            });
        }
        return res.status(200).json({
            success: true,
            data: category,
        });
    }
    catch (error) {
        console.error("Error fetching category:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin danh mục",
        });
    }
};
exports.getCategoryBySlug = getCategoryBySlug;
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await prisma.category.findUnique({
            where: { id },
            include: {
                courses: {
                    where: { isActive: true },
                },
            },
        });
        if (!category) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy danh mục",
            });
        }
        return res.status(200).json({
            success: true,
            data: category,
        });
    }
    catch (error) {
        console.error("Error fetching category:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin danh mục",
        });
    }
};
exports.getCategoryById = getCategoryById;

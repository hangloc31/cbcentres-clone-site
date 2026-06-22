"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeaturedCourses = exports.getCourseById = exports.getCourseBySlug = exports.getCourses = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getCourses = async (req, res) => {
    try {
        const { categoryId, featured, limit } = req.query;
        const where = { isActive: true };
        if (categoryId) {
            where.categoryId = categoryId;
        }
        if (featured === "true") {
            where.isFeatured = true;
        }
        const courses = await prisma.course.findMany({
            where,
            include: {
                category: true,
            },
            orderBy: { createdAt: "desc" },
            take: limit ? parseInt(limit) : undefined,
        });
        return res.status(200).json({
            success: true,
            data: courses,
        });
    }
    catch (error) {
        console.error("Error fetching courses:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách khóa học",
        });
    }
};
exports.getCourses = getCourses;
const getCourseBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const course = await prisma.course.findFirst({
            where: { slug, isActive: true },
            include: {
                category: true,
            },
        });
        if (!course) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy khóa học",
            });
        }
        return res.status(200).json({
            success: true,
            data: course,
        });
    }
    catch (error) {
        console.error("Error fetching course:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin khóa học",
        });
    }
};
exports.getCourseBySlug = getCourseBySlug;
const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await prisma.course.findUnique({
            where: { id },
            include: {
                category: true,
            },
        });
        if (!course) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy khóa học",
            });
        }
        return res.status(200).json({
            success: true,
            data: course,
        });
    }
    catch (error) {
        console.error("Error fetching course:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin khóa học",
        });
    }
};
exports.getCourseById = getCourseById;
const getFeaturedCourses = async (req, res) => {
    try {
        const courses = await prisma.course.findMany({
            where: {
                isActive: true,
                isFeatured: true,
            },
            include: {
                category: true,
            },
            orderBy: { createdAt: "desc" },
            take: 6,
        });
        return res.status(200).json({
            success: true,
            data: courses,
        });
    }
    catch (error) {
        console.error("Error fetching featured courses:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách khóa học nổi bật",
        });
    }
};
exports.getFeaturedCourses = getFeaturedCourses;

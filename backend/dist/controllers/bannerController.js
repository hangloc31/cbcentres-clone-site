"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveBanners = exports.getBanners = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const bannerSelect = {
    id: true,
    image_url: true,
    title: true,
    target_url: true,
    order: true,
    isActive: true,
    createdAt: true,
    updatedAt: true,
};
const getBanners = async (req, res) => {
    try {
        const banners = await prisma.banner.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
            select: bannerSelect,
        });
        return res.status(200).json({
            success: true,
            data: banners,
        });
    }
    catch (error) {
        console.error("Error fetching banners:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách banner",
        });
    }
};
exports.getBanners = getBanners;
const getActiveBanners = async (req, res) => {
    try {
        const banners = await prisma.banner.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
            select: bannerSelect,
            // take: 5,
        });
        return res.status(200).json({
            success: true,
            data: banners,
        });
    }
    catch (error) {
        console.error("Error fetching active banners:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách banner",
        });
    }
};
exports.getActiveBanners = getActiveBanners;

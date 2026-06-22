"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveFeatures = exports.getFeatures = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getFeatures = async (req, res) => {
    try {
        const features = await prisma.feature.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
        });
        return res.status(200).json({
            success: true,
            data: features,
        });
    }
    catch (error) {
        console.error("Error fetching features:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách tính năng",
        });
    }
};
exports.getFeatures = getFeatures;
const getActiveFeatures = async (req, res) => {
    try {
        const features = await prisma.feature.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
            take: 4,
        });
        return res.status(200).json({
            success: true,
            data: features,
        });
    }
    catch (error) {
        console.error("Error fetching active features:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách tính năng",
        });
    }
};
exports.getActiveFeatures = getActiveFeatures;

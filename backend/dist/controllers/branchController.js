"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBranchById = exports.getBranchByCity = exports.getBranches = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getBranches = async (req, res) => {
    try {
        const branches = await prisma.branch.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
        });
        return res.status(200).json({
            success: true,
            data: branches,
        });
    }
    catch (error) {
        console.error("Error fetching branches:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách chi nhánh",
        });
    }
};
exports.getBranches = getBranches;
const getBranchByCity = async (req, res) => {
    try {
        const { city } = req.params;
        const branch = await prisma.branch.findFirst({
            where: {
                city: { equals: city, mode: "insensitive" },
                isActive: true,
            },
        });
        if (!branch) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy chi nhánh",
            });
        }
        return res.status(200).json({
            success: true,
            data: branch,
        });
    }
    catch (error) {
        console.error("Error fetching branch:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin chi nhánh",
        });
    }
};
exports.getBranchByCity = getBranchByCity;
const getBranchById = async (req, res) => {
    try {
        const { id } = req.params;
        const branch = await prisma.branch.findUnique({
            where: { id },
        });
        if (!branch) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy chi nhánh",
            });
        }
        return res.status(200).json({
            success: true,
            data: branch,
        });
    }
    catch (error) {
        console.error("Error fetching branch:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin chi nhánh",
        });
    }
};
exports.getBranchById = getBranchById;

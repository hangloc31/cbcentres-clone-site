"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateConsultation = exports.getConsultationById = exports.getConsultations = exports.createConsultation = void 0;
const client_1 = require("@prisma/client");
const validations_1 = require("../validations");
const prisma = new client_1.PrismaClient();
const createConsultation = async (req, res) => {
    try {
        const validatedData = validations_1.createConsultationSchema.parse(req.body);
        const consultation = await prisma.consultation.create({
            data: {
                fullName: validatedData.fullName,
                phone: validatedData.phone,
                email: validatedData.email || null,
                courseId: validatedData.courseId || null,
                note: validatedData.note || null,
                status: "pending",
            },
            include: {
                course: true,
            },
        });
        return res.status(201).json({
            success: true,
            data: consultation,
            message: "Đăng ký tư vấn thành công! Chúng tôi sẽ liên hệ với bạn sớm.",
        });
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({
                success: false,
                error: error.message,
            });
        }
        console.error("Error creating consultation:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể tạo yêu cầu tư vấn",
        });
    }
};
exports.createConsultation = createConsultation;
const getConsultations = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const where = {};
        if (status) {
            where.status = status;
        }
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const [consultations, total] = await Promise.all([
            prisma.consultation.findMany({
                where,
                include: {
                    course: true,
                },
                orderBy: { createdAt: "desc" },
                skip,
                take: parseInt(limit),
            }),
            prisma.consultation.count({ where }),
        ]);
        return res.status(200).json({
            success: true,
            data: consultations,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit)),
            },
        });
    }
    catch (error) {
        console.error("Error fetching consultations:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy danh sách yêu cầu tư vấn",
        });
    }
};
exports.getConsultations = getConsultations;
const getConsultationById = async (req, res) => {
    try {
        const { id } = req.params;
        const consultation = await prisma.consultation.findUnique({
            where: { id },
            include: {
                course: true,
            },
        });
        if (!consultation) {
            return res.status(404).json({
                success: false,
                error: "Không tìm thấy yêu cầu tư vấn",
            });
        }
        return res.status(200).json({
            success: true,
            data: consultation,
        });
    }
    catch (error) {
        console.error("Error fetching consultation:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể lấy thông tin yêu cầu tư vấn",
        });
    }
};
exports.getConsultationById = getConsultationById;
const updateConsultation = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, note } = req.body;
        const consultation = await prisma.consultation.update({
            where: { id },
            data: {
                ...(status && { status }),
                ...(note !== undefined && { note }),
            },
            include: {
                course: true,
            },
        });
        return res.status(200).json({
            success: true,
            data: consultation,
            message: "Cập nhật thành công",
        });
    }
    catch (error) {
        console.error("Error updating consultation:", error);
        return res.status(500).json({
            success: false,
            error: "Không thể cập nhật yêu cầu tư vấn",
        });
    }
};
exports.updateConsultation = updateConsultation;

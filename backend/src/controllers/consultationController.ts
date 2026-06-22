import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { createConsultationSchema } from "../validations";

const prisma = new PrismaClient();

export const createConsultation = async (req: Request, res: Response) => {
  try {
    const validatedData = createConsultationSchema.parse(req.body);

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
  } catch (error) {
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

export const getConsultations = async (req: Request, res: Response) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const [consultations, total] = await Promise.all([
      prisma.consultation.findMany({
        where,
        include: {
          course: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.consultation.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      data: consultations,
      pagination: {
        total,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        totalPages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    console.error("Error fetching consultations:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách yêu cầu tư vấn",
    });
  }
};

export const getConsultationById = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching consultation:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy thông tin yêu cầu tư vấn",
    });
  }
};

export const updateConsultation = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error updating consultation:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể cập nhật yêu cầu tư vấn",
    });
  }
};

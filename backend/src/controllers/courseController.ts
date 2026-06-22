import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getCourses = async (req: Request, res: Response) => {
  try {
    const { categoryId, featured, limit } = req.query;

    const where: any = { isActive: true };

    if (categoryId) {
      where.categoryId = categoryId as string;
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
      take: limit ? parseInt(limit as string) : undefined,
    });

    return res.status(200).json({
      success: true,
      data: courses,
    });
  } catch (error) {
    console.error("Error fetching courses:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách khóa học",
    });
  }
};

export const getCourseBySlug = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching course:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy thông tin khóa học",
    });
  }
};

export const getCourseById = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching course:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy thông tin khóa học",
    });
  }
};

export const getFeaturedCourses = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching featured courses:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách khóa học nổi bật",
    });
  }
};

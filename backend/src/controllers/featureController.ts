import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getFeatures = async (req: Request, res: Response) => {
  try {
    const features = await prisma.feature.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      success: true,
      data: features,
    });
  } catch (error) {
    console.error("Error fetching features:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách tính năng",
    });
  }
};

export const getActiveFeatures = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching active features:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách tính năng",
    });
  }
};

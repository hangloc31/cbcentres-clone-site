import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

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

export const getBanners = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching banners:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách banner",
    });
  }
};

export const getActiveBanners = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching active banners:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách banner",
    });
  }
};

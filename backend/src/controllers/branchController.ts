import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getBranches = async (req: Request, res: Response) => {
  try {
    const branches = await prisma.branch.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      success: true,
      data: branches,
    });
  } catch (error) {
    console.error("Error fetching branches:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy danh sách chi nhánh",
    });
  }
};

export const getBranchByCity = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching branch:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy thông tin chi nhánh",
    });
  }
};

export const getBranchById = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error("Error fetching branch:", error);
    return res.status(500).json({
      success: false,
      error: "Không thể lấy thông tin chi nhánh",
    });
  }
};

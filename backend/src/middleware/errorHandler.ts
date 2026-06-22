import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error("Error:", err);

  return res.status(500).json({
    success: false,
    error: "Đã xảy ra lỗi hệ thống",
  });
};

export const notFound = (req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    error: "Không tìm thấy endpoint",
  });
};

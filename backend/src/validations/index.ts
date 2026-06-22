import { z } from "zod";

export const createConsultationSchema = z.object({
  fullName: z.string().min(2, "Họ tên phải có ít nhất 2 ký tự"),
  phone: z.string().regex(/^[0-9]{10,11}$/, "Số điện thoại không hợp lệ"),
  email: z.string().email("Email không hợp lệ").optional().or(z.literal("")),
  courseId: z.string().optional().or(z.literal("")),
  note: z.string().optional().or(z.literal("")),
});

export type CreateConsultationInput = z.infer<typeof createConsultationSchema>;

export const updateConsultationSchema = z.object({
  status: z.enum(["pending", "contacted", "completed", "cancelled"]).optional(),
  note: z.string().optional().or(z.literal("")),
});

export type UpdateConsultationInput = z.infer<typeof updateConsultationSchema>;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateConsultationSchema = exports.createConsultationSchema = void 0;
const zod_1 = require("zod");
exports.createConsultationSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2, "Họ tên phải có ít nhất 2 ký tự"),
    phone: zod_1.z.string().regex(/^[0-9]{10,11}$/, "Số điện thoại không hợp lệ"),
    email: zod_1.z.string().email("Email không hợp lệ").optional().or(zod_1.z.literal("")),
    courseId: zod_1.z.string().optional().or(zod_1.z.literal("")),
    note: zod_1.z.string().optional().or(zod_1.z.literal("")),
});
exports.updateConsultationSchema = zod_1.z.object({
    status: zod_1.z.enum(["pending", "contacted", "completed", "cancelled"]).optional(),
    note: zod_1.z.string().optional().or(zod_1.z.literal("")),
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);
    return res.status(500).json({
        success: false,
        error: "Đã xảy ra lỗi hệ thống",
    });
};
exports.errorHandler = errorHandler;
const notFound = (req, res) => {
    return res.status(404).json({
        success: false,
        error: "Không tìm thấy endpoint",
    });
};
exports.notFound = notFound;

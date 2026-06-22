"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Phone,
  Mail,
  BookOpen,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface Course {
  id: string;
  name: string;
}

export default function ConsultationForm({ courses }: { courses: Course[] }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    courseId: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch("http://localhost:5000/api/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({
          type: "success",
          text: data.message || "Đăng ký thành công!",
        });
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          courseId: "",
          note: "",
        });
      } else {
        setMessage({ type: "error", text: data.error || "Có lỗi xảy ra" });
      }
    } catch {
      setMessage({ type: "error", text: "Không thể kết nối đến server" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    "h-12 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base transition-all duration-200 outline-none placeholder:text-slate-400 focus:border-[#0e4b89] focus:ring-4 focus:ring-[#0e4b89]/10 hover:border-slate-300";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] bg-white p-6 shadow-xl shadow-[#0e4b89]/5 ring-1 ring-slate-100 md:p-10"
    >
      {message && (
        <div
          className={`mb-8 flex items-center gap-3 rounded-xl p-4 ${
            message.type === "success"
              ? "border-2 border-green-200 bg-green-50 text-green-800"
              : "border-2 border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          )}
          <p className="font-medium">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-2.5">
          <Label
            htmlFor="fullName"
            className="text-sm font-bold text-[#0e4b89]"
          >
            Họ và tên <span className="text-[#ba110e]">*</span>
          </Label>
          <div className="relative group">
            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0e4b89]" />
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              required
              placeholder="Nguyễn Văn A"
              className={`${inputBaseClass} pl-12`}
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2.5">
          <Label htmlFor="phone" className="text-sm font-bold text-[#0e4b89]">
            Số điện thoại <span className="text-[#ba110e]">*</span>
          </Label>
          <div className="relative group">
            <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0e4b89]" />
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
              placeholder="0912345678"
              className={`${inputBaseClass} pl-12`}
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2.5">
          <Label htmlFor="email" className="text-sm font-bold text-[#0e4b89]">
            Email
          </Label>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0e4b89]" />
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="email@example.com"
              className={`${inputBaseClass} pl-12`}
            />
          </div>
        </div>

        {/* Course */}
        <div className="space-y-2.5">
          <Label htmlFor="course" className="text-sm font-bold text-[#0e4b89]">
            Khóa học quan tâm
          </Label>
          <div className="relative group">
            <BookOpen className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 pointer-events-none transition-colors group-focus-within:text-[#0e4b89]" />
            <Select
              value={formData.courseId}
              onValueChange={(value) =>
                setFormData({ ...formData, courseId: value || "" })
              }
            >
              <SelectTrigger className={`${inputBaseClass} pl-12 pr-10`}>
                <SelectValue placeholder="Chọn khóa học">
                  {(selectedId) => {
                    const selectedCourse = courses.find(
                      (c) => c.id === selectedId,
                    );
                    return selectedCourse
                      ? selectedCourse.name
                      : "Chọn khóa học";
                  }}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Note */}
        <div className="md:col-span-2 space-y-2.5">
          <Label htmlFor="note" className="text-sm font-bold text-[#0e4b89]">
            Ghi chú
          </Label>
          <div className="relative group">
            <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-slate-400 transition-colors group-focus-within:text-[#0e4b89]" />
            <Textarea
              id="note"
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              placeholder="Nhập ghi chú của bạn..."
              rows={4}
              className={`${inputBaseClass} pl-12 pt-3 min-h-[120px] resize-none`}
            />
          </div>
        </div>
      </div>

      <Button
        type="submit"
        className="mt-8 h-14 w-full rounded-xl bg-[#ba110e] text-base font-bold shadow-lg shadow-[#ba110e]/20 transition-all duration-200 hover:bg-[#9f0f0c] hover:shadow-xl hover:shadow-[#ba110e]/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Đang gửi...
          </>
        ) : (
          <>
            <Send className="mr-2 h-5 w-5" />
            Đăng ký tư vấn
          </>
        )}
      </Button>
    </form>
  );
}

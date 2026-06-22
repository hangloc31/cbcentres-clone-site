import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Users } from "lucide-react";

interface Course {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price?: number;
  duration?: string;
  ageGroup?: string;
  image?: string;
  category?: {
    name: string;
  };
}

export default function FeaturedCourses({ courses }: { courses: Course[] }) {
  const displayCourses: Course[] =
    courses.length > 0
      ? courses
      : [
          {
            id: "fallback-starters",
            name: "English Starters",
            slug: "english-starters",
            description:
              "Khơi gợi hứng thú học tiếng Anh cho trẻ qua trò chơi, dự án và giao tiếp tự nhiên.",
            duration: "3 buổi/tuần",
            ageGroup: "4 - 6 tuổi",
            category: { name: "Mầm non" },
          },
          {
            id: "fallback-juniors",
            name: "English Juniors",
            slug: "english-juniors",
            description:
              "Xây nền từ vựng, ngữ pháp và phản xạ nghe nói cho học sinh tiểu học.",
            duration: "36 tuần",
            ageGroup: "7 - 11 tuổi",
            category: { name: "Thiếu nhi" },
          },
          {
            id: "fallback-ielts",
            name: "IELTS Foundation",
            slug: "ielts-foundation",
            description:
              "Lộ trình IELTS bài bản, bám sát mục tiêu điểm số và năng lực hiện tại.",
            duration: "6 tháng",
            ageGroup: "12+ tuổi",
            category: { name: "IELTS" },
          },
        ];

  return (
    <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      {displayCourses.map((course, index) => (
        <div
          key={course.id}
          className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_45px_rgba(14,75,137,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(14,75,137,0.14)]"
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            {course.image ? (
              <Image
                src={course.image}
                alt={course.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center ${index % 2 === 0 ? "bg-[#0e4b89]" : "bg-[#ba110e]"}`}
              >
                <div className="rounded-full bg-white/15 px-8 py-6 text-center text-white backdrop-blur-sm">
                  <div className="text-5xl font-black">CB</div>
                  <div className="mt-2 text-sm font-bold uppercase tracking-[0.3em]">
                    Course
                  </div>
                </div>
              </div>
            )}
            {course.category ? (
              <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-[#ba110e] shadow-lg">
                {course.category.name}
              </span>
            ) : null}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="mb-3 line-clamp-2 text-xl font-black text-slate-900 group-hover:text-[#0e4b89]">
              {course.name}
            </h3>
            {course.description && (
              <p className="mb-5 line-clamp-2 text-sm leading-6 text-slate-600">
                {course.description}
              </p>
            )}

            {/* Meta info */}
            <div className="mb-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-500">
              {course.duration && (
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>{course.duration}</span>
                </div>
              )}
              {course.ageGroup && (
                <div className="flex items-center gap-1.5">
                  <Users size={14} />
                  <span>{course.ageGroup}</span>
                </div>
              )}
            </div>

            {/* Price and Link */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-5">
              {course.price && (
                <span className="text-lg font-black text-[#ba110e]">
                  {course.price.toLocaleString("vi-VN")}đ
                </span>
              )}
              <Link
                href={`/courses/${course.slug}`}
                className="ml-auto inline-flex items-center gap-1 text-sm font-black text-[#0e4b89] hover:text-[#ba110e]"
              >
                Chi tiết <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

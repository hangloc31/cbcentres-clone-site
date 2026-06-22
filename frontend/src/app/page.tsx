import { Suspense } from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import FeaturedCourses from "@/components/FeaturedCourses";
import ConsultationForm from "@/components/ConsultationForm";
import StatsCounter from "@/components/StatsCounter";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Monitor,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

async function getBanners() {
  try {
    const res = await fetch("http://localhost:5000/api/banners/active", {
      // next: { revalidate: 3600 },
      cache: "no-store",
    });
    if (!res.ok) return { data: [] };
    return res.json();
  } catch {
    return { data: [] };
  }
}

async function getFeaturedCourses() {
  try {
    const res = await fetch("http://localhost:5000/api/courses/featured", {
      cache: "no-store",
    });
    if (!res.ok) return { data: [] };
    return res.json();
  } catch {
    return { data: [] };
  }
}

async function getCategories() {
  try {
    const res = await fetch("http://localhost:5000/api/categories", {
      cache: "no-store",
    });
    if (!res.ok) return { data: [] };
    return res.json();
  } catch {
    return { data: [] };
  }
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  _count?: {
    courses: number;
  };
}

export default async function HomePage() {
  const [bannersData, coursesData, categoriesData] = await Promise.all([
    getBanners(),
    getFeaturedCourses(),
    getCategories(),
  ]);

  return (
    <div className="bg-white">
      {/* Hero Section with Banners */}
      <Suspense fallback={<div className="h-96 animate-pulse bg-slate-100" />}>
        <Hero banners={bannersData.data || []} />
      </Suspense>

      <StatsCounter />

      {/* Features Section */}
      <section
        id="why-us"
        className="relative overflow-hidden bg-[#f8f8f8] pt-40 pb-20"
      >
        <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-44 rounded-tl-full bg-[#0e4b89] md:h-72 md:w-72" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-[#ba110e] px-5 py-2 text-sm font-black uppercase tracking-wide text-white shadow-sm">
              Vì sao chọn CB Centres?
            </p>
            <h2 className="mb-5 max-w-xl text-3xl font-black leading-tight tracking-tight text-[#0e4b89] md:text-5xl">
              Môi trường học tập giúp học viên tiến bộ thật
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              CB Centres mang đến trải nghiệm học tập tiếng Anh tốt nhất với đội
              ngũ giáo viên chuyên nghiệp, chương trình chuẩn quốc tế và lộ
              trình rõ ràng cho từng học viên.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Award,
                title: "Giáo viên bản ngữ",
                desc: "100% giáo viên có chứng chỉ quốc tế TESOL/TEFL, giàu kinh nghiệm giảng dạy",
              },
              {
                icon: Monitor,
                title: "Lớp học hiện đại",
                desc: "Thiết bị đa phương tiện, phòng học chuẩn quốc tế, tối đa 12 học viên/lớp",
              },
              {
                icon: Target,
                title: "Lộ trình cá nhân hóa",
                desc: "Đánh giá đầu vào chi tiết, lộ trình riêng theo từng năng lực và mục tiêu",
              },
              {
                icon: TrendingUp,
                title: "Theo dõi tiến bộ",
                desc: "Báo cáo chi tiết sau mỗi buổi, đảm bảo học viên tiến bộ rõ ràng",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg shadow-[#0e4b89]/5 ring-1 ring-slate-100 transition-all hover:shadow-xl hover:shadow-[#0e4b89]/10"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ba110e] to-[#d4143a] shadow-md">
                  <Icon className="text-white" size={28} strokeWidth={2.5} />
                </div>
                <h3 className="mb-2 text-xl font-black text-[#0e4b89]">
                  {title}
                </h3>
                <p className="leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="bg-[#ba110e] py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-black uppercase tracking-wide text-white">
                <Sparkles size={16} /> Chương trình đào tạo
              </p>
              <h2 className="max-w-3xl text-3xl font-black leading-snug tracking-tight text-white md:text-5xl">
                Lựa chọn lộ trình phù hợp với mục tiêu của từng học viên
              </h2>
            </div>
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 font-black text-white hover:text-red-100"
            >
              Tư vấn lộ trình <ArrowRight size={18} />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(categoriesData.data || []).map(
              (category: Category, index: number) => (
                <div
                  key={category.id}
                  className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_45px_rgba(14,75,137,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(14,75,137,0.14)]"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div
                        className={`flex h-full w-full items-center justify-center ${index % 2 === 0 ? "bg-gradient-to-br from-[#0e4b89] to-[#1a6bb0]" : "bg-gradient-to-br from-[#ba110e] to-[#e24b45]"}`}
                      >
                        <span className="text-6xl font-black text-white">
                          {category.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-3 text-xl font-black text-slate-900 transition group-hover:text-[#ba110e]">
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="mb-4 flex-1 text-sm leading-6 text-slate-600">
                        {category.description}
                      </p>
                    )}
                    {category._count && (
                      <p className="mb-4 text-sm font-black text-[#0e4b89]">
                        {category._count.courses} khóa học
                      </p>
                    )}
                    <a
                      href={`/programs/${category.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ba110e] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0e4b89]"
                    >
                      Tìm hiểu thêm <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 inline-flex rounded-full bg-[#0e4b89]/10 px-4 py-2 text-sm font-black uppercase tracking-wide text-[#0e4b89]">
              Khóa học tiêu biểu
            </p>
            <h2 className="mb-5 text-3xl font-black tracking-tight text-[#0e4b89] md:text-5xl">
              Khóa học nổi bật
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600">
              Khám phá các khóa học tiếng Anh được thiết kế phù hợp với mọi độ
              tuổi và mục tiêu
            </p>
          </div>
          <Suspense
            fallback={<div className="h-64 animate-pulse bg-slate-100" />}
          >
            <FeaturedCourses courses={coursesData.data || []} />
          </Suspense>
        </div>
      </section>

      <section className="overflow-hidden bg-[#ba110e] py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-red-100">
              CB Centres Method
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Học tiếng Anh bằng trải nghiệm, không chỉ học thuộc lòng
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Luyện phản xạ giao tiếp trong từng buổi học",
              "Bài tập và dự án phù hợp năng lực",
              "Báo cáo tiến bộ rõ ràng cho phụ huynh",
              "Hoạt động ngoại khóa tăng tự tin",
            ].map((item) => (
              <div
                key={item}
                className="rounded-3xl bg-white p-5 text-[#0e4b89]"
              >
                <CheckCircle2 className="mb-4 text-red-200" size={26} />
                <p className="font-bold leading-7">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section id="consultation" className="bg-[#f8f8f8] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-white p-5 shadow-2xl shadow-[#0e4b89]/10 ring-1 ring-slate-100 md:p-8">
            <div className="mb-10 text-center">
              <p className="mb-3 inline-flex rounded-full bg-[#ba110e]/10 px-4 py-2 text-sm font-black uppercase tracking-wide text-[#ba110e]">
                Nhận tư vấn miễn phí
              </p>
              <h2 className="mb-4 text-3xl font-black tracking-tight text-[#0e4b89] md:text-5xl">
                Đăng ký tư vấn miễn phí
              </h2>
              <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600">
                Để lại thông tin, chúng tôi sẽ liên hệ và tư vấn lộ trình học
                tập phù hợp nhất cho bạn
              </p>
            </div>
            <ConsultationForm courses={coursesData.data || []} />
          </div>
        </div>
      </section>
    </div>
  );
}

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Users, Clock, Award } from "lucide-react";

interface Course {
  id: string;
  name: string;
  slug: string;
  description?: string;
  duration?: string;
  level?: string;
  price?: number;
  image?: string;
}

interface CategoryDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  courses: Course[];
}

async function getCategoryBySlug(slug: string): Promise<CategoryDetail | null> {
  try {
    const res = await fetch(`http://localhost:5000/api/categories/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export default async function ProgramDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#0e4b89] to-[#1a6bb0] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <Link
            href="/#programs"
            className="mb-6 inline-flex items-center gap-2 text-sm font-black text-red-100 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Quay lại chương trình
          </Link>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">
                {category.name}
              </h1>
              <p className="mb-6 text-lg leading-8 text-red-100">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <BookOpen size={18} />
                  <span className="font-bold">
                    {category.courses.length} khóa học
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <Users size={18} />
                  <span className="font-bold">Lớp nhỏ tối đa 12 học viên</span>
                </div>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden rounded-[2rem] lg:h-80">
              {category.image ? (
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ba110e] to-[#d4143a]">
                  <span className="text-8xl font-black text-white">
                    {category.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12">
            <h2 className="mb-4 text-3xl font-black tracking-tight text-[#0e4b89] md:text-4xl">
              Các khóa học trong chương trình
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              Khám phá các khóa học chi tiết được thiết kế phù hợp với từng năng
              lực và mục tiêu học tập
            </p>
          </div>

          {category.courses.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.courses.map((course) => (
                <div
                  key={course.id}
                  className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_45px_rgba(14,75,137,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(14,75,137,0.14)]"
                >
                  <div className="relative h-48 overflow-hidden">
                    {course.image ? (
                      <Image
                        src={course.image}
                        alt={course.name}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0e4b89] to-[#1a6bb0]">
                        <BookOpen className="text-white" size={48} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-3 text-xl font-black text-slate-900 transition group-hover:text-[#ba110e]">
                      {course.name}
                    </h3>
                    {course.description && (
                      <p className="mb-4 flex-1 text-sm leading-6 text-slate-600">
                        {course.description}
                      </p>
                    )}
                    <div className="mb-4 flex flex-wrap gap-3">
                      {course.duration && (
                        <div className="flex items-center gap-1 text-sm text-slate-600">
                          <Clock size={16} />
                          <span>{course.duration}</span>
                        </div>
                      )}
                      {course.level && (
                        <div className="flex items-center gap-1 text-sm text-slate-600">
                          <Award size={16} />
                          <span>{course.level}</span>
                        </div>
                      )}
                    </div>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ba110e] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0e4b89]"
                    >
                      Xem chi tiết khóa học
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-slate-600">
                Chương trình đang được cập nhật. Vui lòng quay lại sau!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#f8f8f8] py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-black tracking-tight text-[#0e4b89] md:text-4xl">
            Bắt đầu hành trình học tập ngay hôm nay
          </h2>
          <p className="mb-8 text-lg leading-8 text-slate-600">
            Để lại thông tin, chúng tôi sẽ tư vấn lộ trình phù hợp nhất cho bạn
          </p>
          <Link
            href="/#consultation"
            className="inline-flex items-center gap-2 rounded-full bg-[#ba110e] px-8 py-4 text-base font-black text-white transition hover:bg-[#0e4b89]"
          >
            Đăng ký tư vấn miễn phí
          </Link>
        </div>
      </section>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: "Không tìm thấy chương trình",
    };
  }

  return {
    title: `${category.name} | CB Centres`,
    description: category.description,
  };
}

import Link from "next/link";
import Image from "next/image";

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

export default function Categories({ categories }: { categories: Category[] }) {
  const displayCategories: Category[] =
    categories.length > 0
      ? categories
      : [
          {
            id: "fallback-kids",
            name: "Tiếng Anh thiếu nhi",
            slug: "tieng-anh-thieu-nhi",
            description:
              "Học qua hoạt động, phát âm chuẩn và phản xạ tự nhiên.",
            _count: { courses: 4 },
          },
          {
            id: "fallback-teens",
            name: "Tiếng Anh thiếu niên",
            slug: "tieng-anh-thieu-nien",
            description:
              "Tăng tốc nghe nói đọc viết, tự tin trong lớp học quốc tế.",
            _count: { courses: 3 },
          },
          {
            id: "fallback-ielts",
            name: "IELTS & học thuật",
            slug: "ielts-hoc-thuat",
            description:
              "Lộ trình luyện thi rõ mục tiêu, theo sát năng lực từng học viên.",
            _count: { courses: 5 },
          },
          {
            id: "fallback-communication",
            name: "Giao tiếp người lớn",
            slug: "giao-tiep-nguoi-lon",
            description:
              "Thực hành tình huống đời thật cho công việc và du lịch.",
            _count: { courses: 2 },
          },
        ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {displayCategories.map((category, index) => (
        <Link
          key={category.id}
          href={`/courses?category=${category.slug}`}
          className="group"
        >
          <div className="h-full overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_45px_rgba(14,75,137,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(14,75,137,0.14)]">
            {/* Image */}
            <div className="relative h-44 overflow-hidden">
              {category.image ? (
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center ${index % 2 === 0 ? "bg-gradient-to-br from-[#0e4b89] to-[#1a6bb0]" : "bg-gradient-to-br from-[#ba110e] to-[#e24b45]"}`}
                >
                  <span className="text-5xl font-black text-white">
                    {category.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="mb-2 text-lg font-black text-slate-900 transition group-hover:text-[#ba110e]">
                {category.name}
              </h3>
              {category.description && (
                <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              )}
              {category._count && (
                <p className="text-sm font-black text-[#0e4b89]">
                  {category._count.courses} khóa học
                </p>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

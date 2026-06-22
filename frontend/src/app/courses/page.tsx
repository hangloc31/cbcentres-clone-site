import { Suspense } from "react";
import CourseCard from "@/components/CourseCard";

interface Category {
  id: string;
  name: string;
  slug: string;
}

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

interface SearchParams {
  category?: string;
}

async function getCategories() {
  const res = await fetch("http://localhost:5000/api/categories", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  return res.json();
}

async function getCourses(categorySlug?: string) {
  let url = "http://localhost:5000/api/courses";
  if (categorySlug) {
    url += `?categoryId=${categorySlug}`;
  }

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const [categoriesData, coursesData] = await Promise.all([
    getCategories(),
    getCourses(searchParams.category),
  ]);

  const categories = (categoriesData.data || []) as Category[];
  const courses = (coursesData.data || []) as Course[];
  const selectedCategory = searchParams.category;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Khóa học tiếng Anh
          </h1>
          <p className="text-xl text-blue-100">
            Lựa chọn khóa học phù hợp với độ tuổi và mục tiêu của bạn
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Danh mục</h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/courses"
                    className={`block px-4 py-2 rounded-lg transition ${
                      !selectedCategory
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    Tất cả khóa học
                  </a>
                </li>
                {categories.map((category: Category) => (
                  <li key={category.id}>
                    <a
                      href={`/courses?category=${category.slug}`}
                      className={`block px-4 py-2 rounded-lg transition ${
                        selectedCategory === category.slug
                          ? "bg-blue-600 text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Course Grid */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory
                  ? categories.find(
                      (c: Category) => c.slug === selectedCategory,
                    )?.name || "Khóa học"
                  : "Tất cả khóa học"}
              </h2>
              <p className="text-gray-600 mt-2">{courses.length} khóa học</p>
            </div>

            {courses.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg">
                  Chưa có khóa học nào trong danh mục này.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {courses.map((course: Course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

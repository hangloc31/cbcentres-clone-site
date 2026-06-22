import Link from "next/link";
import Image from "next/image";
import { Clock, Users } from "lucide-react";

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

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition h-full flex flex-col">
      {/* Image */}
      <div className="relative h-48">
        {course.image ? (
          <Image
            src={course.image}
            alt={course.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">No image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {course.name}
        </h3>
        {course.category && (
          <p className="text-sm text-blue-600 mb-2">{course.category.name}</p>
        )}
        {course.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
            {course.description}
          </p>
        )}

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{course.duration}</span>
            </div>
          )}
          {course.ageGroup && (
            <div className="flex items-center gap-1">
              <Users size={14} />
              <span>{course.ageGroup}</span>
            </div>
          )}
        </div>

        {/* Price and Link */}
        <div className="flex justify-between items-center pt-4 border-t">
          {course.price && (
            <span className="text-lg font-bold text-blue-600">
              {course.price.toLocaleString("vi-VN")}đ
            </span>
          )}
          <Link
            href={`/courses/${course.slug}`}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            Chi tiết →
          </Link>
        </div>
      </div>
    </div>
  );
}

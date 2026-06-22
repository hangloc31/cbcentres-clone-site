import { Laptop, MapPin, Target, Users } from "lucide-react";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

const iconMap: Record<string, React.ElementType> = {
  Users,
  Laptop,
  Target,
  MapPin,
};

export default function Features({ features }: { features: Feature[] }) {
  const displayFeatures: Feature[] =
    features.length > 0
      ? features
      : [
          {
            id: "fallback-1",
            title: "Giáo viên tận tâm",
            description:
              "Đồng hành sát sao, sửa lỗi phát âm và giúp học viên tiến bộ từng buổi.",
            icon: "Users",
          },
          {
            id: "fallback-2",
            title: "Lớp học hiện đại",
            description:
              "Không gian học sáng tạo, nhiều hoạt động tương tác và thực hành giao tiếp.",
            icon: "Laptop",
          },
          {
            id: "fallback-3",
            title: "Lộ trình cá nhân hóa",
            description:
              "Kiểm tra đầu vào và theo dõi mục tiêu rõ ràng cho từng học viên.",
            icon: "Target",
          },
          {
            id: "fallback-4",
            title: "Cơ sở thuận tiện",
            description:
              "Hệ thống trung tâm dễ di chuyển, lịch học linh hoạt cho gia đình.",
            icon: "MapPin",
          },
        ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {displayFeatures.map((feature) => {
        const IconComponent = iconMap[feature.icon || ""] || Users;
        return (
          <div
            key={feature.id}
            className="group rounded-[2rem] bg-white p-7 shadow-[0_18px_45px_rgba(14,75,137,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(14,75,137,0.14)]"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0e4b89]/10 transition group-hover:bg-[#ba110e]">
              <IconComponent
                className="text-[#0e4b89] transition group-hover:text-white"
                size={26}
              />
            </div>
            <h3 className="mb-3 text-xl font-black text-slate-900">
              {feature.title}
            </h3>
            <p className="leading-7 text-slate-600">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
}

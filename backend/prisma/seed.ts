/// <reference types="node" />
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed Categories
  const categories = await prisma.category.createMany({
    data: [
      {
        name: "Tiếng Anh Mẫu Giáo",
        slug: "tieng-anh-mau-giao",
        description: "Khóa học tiếng Anh dành cho trẻ mẫu giáo (3-6 tuổi)",
        image:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
        order: 1,
      },
      {
        name: "Tiếng Anh Tiểu Học",
        slug: "tieng-anh-tieu-hoc",
        description:
          "Khóa học tiếng Anh bổ trợ và nâng cao cho học sinh tiểu học",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
        order: 2,
      },
      {
        name: "Luyện Thi IELTS",
        slug: "luyen-thi-ielts",
        description: "Khóa học luyện thi IELTS đảm bảo đầu ra",
        image:
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800",
        order: 3,
      },
      {
        name: "Tiếng Anh Giao Tiếp",
        slug: "tieng-anh-giao-tiep",
        description: "Khóa học tiếng Anh giao tiếp cho người đi làm",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        order: 4,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${categories.count} categories`);

  // Seed Courses
  const courses = await prisma.course.createMany({
    data: [
      {
        name: "Tiếng Anh Mẫu Giáo Cơ Bản",
        slug: "tieng-anh-mau-giao-co-ban",
        description:
          "Khóa học tiếng Anh cơ bản dành cho trẻ 3-6 tuổi với phương pháp học tập vui vẻ, sinh động",
        content:
          "Trẻ sẽ được học tiếng Anh qua các trò chơi, bài hát, tranh ảnh...",
        price: 1500000,
        duration: "6 tháng",
        ageGroup: "3-6 tuổi",
        image:
          "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800",
        isFeatured: true,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "tieng-anh-mau-giao" },
        }))!.id,
      },
      {
        name: "Tiếng Anh Mẫu Giáo Nâng Cao",
        slug: "tieng-anh-mau-giao-nang-cao",
        description:
          "Khóa học nâng cao cho trẻ đã có nền tảng tiếng Anh cơ bản",
        content: "Phát triển kỹ năng nghe nói, từ vựng và ngữ pháp nâng cao...",
        price: 1800000,
        duration: "6 tháng",
        ageGroup: "4-6 tuổi",
        image:
          "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
        isFeatured: true,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "tieng-anh-mau-giao" },
        }))!.id,
      },
      {
        name: "Tiếng Anh Tiểu Học Lớp 1-3",
        slug: "tieng-anh-tieu-hoc-lop-1-3",
        description:
          "Khóa học tiếng Anh bổ trợ theo chương trình SGK cho học sinh lớp 1-3",
        content:
          "Hỗ trợ học sinh làm tốt môn tiếng Anh ở trường, phát triển tư duy...",
        price: 1200000,
        duration: "10 tháng",
        ageGroup: "6-9 tuổi",
        image:
          "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800",
        isFeatured: true,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "tieng-anh-tieu-hoc" },
        }))!.id,
      },
      {
        name: "Tiếng Anh Tiểu Học Lớp 4-5",
        slug: "tieng-anh-tieu-hoc-lop-4-5",
        description: "Khóa học tiếng Anh nâng cao cho học sinh lớp 4-5",
        content: "Phát triển kỹ năng 4 skills: nghe, nói, đọc, viết...",
        price: 1400000,
        duration: "10 tháng",
        ageGroup: "9-11 tuổi",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
        isFeatured: false,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "tieng-anh-tieu-hoc" },
        }))!.id,
      },
      {
        name: "Luyện Thi IELTS 6.5+",
        slug: "luyen-thi-ielts-6-5",
        description: "Khóa học luyện thi IELTS đạt điểm 6.5 trở lên",
        content: "Luyện thi 4 kỹ năng IELTS với giáo viên nước ngoài...",
        price: 8500000,
        duration: "3 tháng",
        ageGroup: "16+ tuổi",
        image:
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800",
        isFeatured: true,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "luyen-thi-ielts" },
        }))!.id,
      },
      {
        name: "Tiếng Anh Giao Tiếp Cơ Bản",
        slug: "tieng-anh-giao-tiep-co-ban",
        description: "Khóa học tiếng Anh giao tiếp cơ bản cho người đi làm",
        content:
          "Tập trung vào kỹ năng giao tiếp thực tế trong công việc và cuộc sống...",
        price: 3200000,
        duration: "3 tháng",
        ageGroup: "18+ tuổi",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        isFeatured: false,
        categoryId: (await prisma.category.findFirst({
          where: { slug: "tieng-anh-giao-tiep" },
        }))!.id,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${courses.count} courses`);

  // Seed Branches
  const branches = await prisma.branch.createMany({
    data: [
      {
        name: "CB Centres Bến Tre",
        address: "123 Đường Nguyễn Đình Chiểu, Phường 1, Thành phố Bến Tre",
        city: "Bến Tre",
        phone: "0275 1234 567",
        email: "bentre@cbcentres.com",
        image:
          "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
        order: 1,
      },
      {
        name: "CB Centres Cần Thơ",
        address: "456 Đường 30/4, Phường Xuân Khánh, Quận Ninh Kiều, Cần Thơ",
        city: "Cần Thơ",
        phone: "0292 1234 567",
        email: "cantho@cbcentres.com",
        image:
          "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800",
        order: 2,
      },
      {
        name: "CB Centres Sóc Trăng",
        address: "789 Đường Trần Hưng Đạo, Phường 1, Thành phố Sóc Trăng",
        city: "Sóc Trăng",
        phone: "0299 1234 567",
        email: "soctrang@cbcentres.com",
        image:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800",
        order: 3,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${branches.count} branches`);

  // Seed Banners
  const banners = await prisma.banner.createMany({
    data: [
      {
        title: "Học Tiếng Anh Hiệu Quả",
        image_url:
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200",
        target_url: "/courses",
        order: 1,
      },
      {
        title: "Luyện Thi IELTS Đảm Bảo",
        image_url:
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200",
        target_url: "/courses/ielts",
        order: 2,
      },
      {
        title: "Tiếng Anh Cho Trẻ Em",
        image_url:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
        target_url: "/courses/kids",
        order: 3,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${banners.count} banners`);

  // Seed Features
  const features = await prisma.feature.createMany({
    data: [
      {
        title: "Giáo Viên Bản Ngữ",
        description:
          "Đội ngũ giáo viên nước ngoài giàu kinh nghiệm, chứng chỉ quốc tế",
        icon: "Users",
        image:
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800",
        order: 1,
      },
      {
        title: "Phương Pháp Hiện Đại",
        description:
          "Áp dụng công nghệ vào giảng dạy, tăng cường tương tác và hiệu quả học tập",
        icon: "Laptop",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
        order: 2,
      },
      {
        title: "Lộ Trình Học Tập Cá Nhân Hóa",
        description:
          "Đánh giá và xây dựng lộ trình học tập phù hợp với từng học viên",
        icon: "Target",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
        order: 3,
      },
      {
        title: "Hệ Thống Chi Nhánh Rộng Khắp",
        description:
          "3 chi nhánh tại Bến Tre, Cần Thơ, Sóc Trăng, thuận tiện cho học viên",
        icon: "MapPin",
        image:
          "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
        order: 4,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${features.count} features`);

  console.log("✅ Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

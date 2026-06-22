"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, Play, Search } from "lucide-react";
import logoCb from "@/images/logo-cb.png";

const scrollToConsultation = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  const element = document.getElementById("consultation");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/courses", label: "Khóa học" },
  { href: "/teachers", label: "Giáo viên" },
  { href: "/news", label: "Tin tức" },
  { href: "/careers", label: "Tuyển dụng" },
  { href: "/store", label: "CB Store" },
  { href: "/contact", label: "Liên hệ" },
] as const;

const getNavLinkClassName = (isActive: boolean) =>
  `flex h-fit items-center border-b-4 py-3.25 transition hover:border-[#ba110e] hover:text-[#ba110e] ${
    isActive
      ? "border-[#ba110e] text-[#ba110e]"
      : "border-transparent text-[#0e4b89]"
  }`;

export default function Header() {
  const pathname = usePathname();

  const isNavLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_8px_24px_rgba(14,75,137,0.08)]">
      {/* Top bar */}
      <div className="bg-[#ba110e] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs font-semibold md:text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="flex items-center gap-1.5">
              <MapPin size={15} />
              <span>
                CB đã có mặt tại: An Giang - Cần Thơ - Đồng Tháp - Vĩnh Long
              </span>
            </div>
            <a
              href="tel:1900866855"
              className="flex items-center gap-1.5 hover:text-white/80"
            >
              <Phone size={15} />
              <span>1900 866 855</span>
            </a>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <button className="hover:text-white/80" aria-label="Tìm kiếm">
              <Search size={16} />
            </button>
            <a
              href="#"
              className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-black text-[#ba110e] hover:bg-white/90"
              aria-label="Facebook"
            >
              f
            </a>
            <a href="#" className="hover:text-white/80" aria-label="Youtube">
              <Play size={18} />
            </a>
            <a
              href="#"
              className="rounded bg-white px-1.5 py-0.5 text-[10px] font-black text-[#ba110e] hover:bg-white/90"
              aria-label="Zalo"
            >
              Zalo
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto max-w-7xl px-4 py-2.5">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="CB Centres"
          >
            <Image
              src={logoCb}
              alt="CB Centres"
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>
          <nav className="hidden h-full items-center gap-5 text-[13px] font-extrabold uppercase tracking-wide xl:gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={getNavLinkClassName(isNavLinkActive(link.href))}
                aria-current={isNavLinkActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {/* <div className="flex items-center gap-3">
            <Link
              href="#consultation"
              onClick={scrollToConsultation}
              className="hidden rounded-full bg-[#ba110e] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition hover:bg-[#9f0f0c] sm:inline-flex"
            >
              Đăng ký tư vấn
            </Link>
            <button
              className="rounded-full border border-slate-200 p-3 text-[#0e4b89] lg:hidden"
              aria-label="Mở menu"
            >
              <Menu size={20} />
            </button>
          </div> */}
        </div>
      </div>
    </header>
  );
}

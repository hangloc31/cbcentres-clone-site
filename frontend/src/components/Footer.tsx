import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0e4b89] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="mb-4 text-2xl font-black">CB Centres</h3>
            <p className="mb-5 leading-7 text-blue-100/75">
              Trung tâm Anh ngữ hàng đầu với phương pháp học tập hiện đại, giáo
              viên bản ngữ và lộ trình cá nhân hóa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-blue-100/75 hover:text-white">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="text-blue-100/75 hover:text-white">
                <Play size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xl font-black">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-blue-100/75 hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-blue-100/75 hover:text-white"
                >
                  Khóa học
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-blue-100/75 hover:text-white"
                >
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-xl font-black">Thông tin liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-blue-100/75">
                  123 Đường Nguyễn Đình Chiểu, Bến Tre
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <a
                  href="tel:0275123456"
                  className="text-blue-100/75 hover:text-white"
                >
                  0275 1234 567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a
                  href="mailto:info@cbcentres.com"
                  className="text-blue-100/75 hover:text-white"
                >
                  info@cbcentres.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-blue-100/60">
          <p>&copy; 2026 CB Centres. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import BranchList from "@/components/BranchList";

async function getBranches() {
  const res = await fetch("http://localhost:5000/api/branches", {
    // next: { revalidate: 3600 },
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function ContactPage() {
  const branchesData = await getBranches();
  const branches = branchesData.data || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Liên hệ với chúng tôi
          </h1>
          <p className="text-xl text-blue-100">
            Để lại thông tin hoặc ghé thăm một trong 3 chi nhánh của chúng tôi
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Gửi tin nhắn cho chúng tôi
              </h2>
              <ContactForm />
            </div>
          </div>

          {/* Branches Info */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Hệ thống chi nhánh
              </h2>
              <Suspense fallback={<div>Đang tải...</div>}>
                <BranchList branches={branches} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

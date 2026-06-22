import { MapPin, Phone, Mail, Clock } from "lucide-react";

interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone?: string;
  email?: string;
  image?: string;
}

export default function BranchList({ branches }: { branches: Branch[] }) {
  if (branches.length === 0) {
    return <p className="text-gray-500">Chưa có thông tin chi nhánh.</p>;
  }

  return (
    <div className="space-y-6">
      {branches.map((branch) => (
        <div
          key={branch.id}
          className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            {branch.name}
          </h3>

          <div className="space-y-2 text-gray-600">
            <div className="flex items-start gap-2">
              <MapPin size={18} className="mt-1 flex-shrink-0 text-blue-600" />
              <span>{branch.address}</span>
            </div>

            {branch.phone && (
              <div className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-blue-600" />
                <a href={`tel:${branch.phone}`} className="hover:text-blue-600">
                  {branch.phone}
                </a>
              </div>
            )}

            {branch.email && (
              <div className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0 text-blue-600" />
                <a
                  href={`mailto:${branch.email}`}
                  className="hover:text-blue-600"
                >
                  {branch.email}
                </a>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

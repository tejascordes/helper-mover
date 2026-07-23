import { User } from 'lucide-react';

const CampusHeader = ({ campusName }) => (
  <header className="sticky top-0 z-50 flex items-center justify-between bg-white px-4 py-3 shadow-sm pt-[env(safe-area-inset-top)]">
    <div className="flex items-center gap-2">
      <span className="text-xl">📍</span>
      <h1 className="font-semibold text-gray-900 truncate">{campusName}</h1>
    </div>
    <button className="rounded-full bg-gray-100 p-2 focus:ring-2 focus:ring-hostelshift-crimson">
      <User className="w-5 h-5 text-gray-700" />
    </button>
  </header>
);

export default CampusHeader;

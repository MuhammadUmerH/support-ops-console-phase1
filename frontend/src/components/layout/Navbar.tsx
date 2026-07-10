import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-xl font-semibold">Support Operations Console</h1>

      <div className="flex items-center gap-5">
        <Search size={20} />
        <Bell size={20} />
        <UserCircle size={28} />
      </div>
    </header>
  );
}

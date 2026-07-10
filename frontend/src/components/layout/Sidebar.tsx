import {
  LayoutDashboard,
  MessageSquare,
  AlertTriangle,
  Package,
  Users,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/conversations", label: "Conversations", icon: MessageSquare },
  { to: "/escalations", label: "Escalations", icon: AlertTriangle },
  { to: "/orders", label: "Orders", icon: Package },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r bg-white">
      <div className="p-6 text-xl font-bold">Support Console</div>

      <nav className="space-y-1 px-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

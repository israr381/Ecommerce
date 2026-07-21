import { Button } from "./Button";
import { useState, type ReactNode } from "react";
import { NavLink } from "react-router";
import { LayoutDashboard, ShoppingBag, Settings, ChevronLeft } from "lucide-react";

type NavItem = {
  to: string;
  label: string;
  end?: boolean;
  icon: ReactNode;
};



const navItems: NavItem[] = [
  { to: "/", label: "Dashboard", end: true, icon: <LayoutDashboard size={20} className="shrink-0" /> },
  { to: "/products", label: "Products", icon: <ShoppingBag size={20} className="shrink-0" /> },
  { to: "/settings", label: "Settings", icon: <Settings size={20} className="shrink-0" /> },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-full shrink-0 border-r border-gray-200 bg-white transition-[width] duration-200 ${collapsed ? "w-16" : "w-56"
        }`}
    >
      <div className="flex h-full flex-col p-3">
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={item.label}
              className={({ isActive }) =>
                `flex items-center rounded-lg py-2.5 text-sm font-medium transition ${collapsed ? "justify-center px-2" : "gap-3 px-3"
                } ${isActive
                  ? "bg-green-50 text-green-700"
                  : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <Button
          variant="collapse"
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={collapsed ? "justify-center px-2" : "gap-2 px-3"}
        >
          <ChevronLeft
            size={18}
            className={`transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`}
          />
          {!collapsed && <span>Collapse</span>}
        </Button>
      </div>
    </aside>
  );
}

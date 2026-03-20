import { Home, CheckSquare, MapPin, Calendar, User } from "lucide-react";
import { Link, useLocation } from "react-router";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { path: "/app", icon: Home, label: "Inicio" },
    { path: "/app/tasks", icon: CheckSquare, label: "Tareas" },
    { path: "/app/places", icon: MapPin, label: "Lugares" },
    { path: "/app/events", icon: Calendar, label: "Eventos" },
    { path: "/app/profile", icon: User, label: "Perfil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center flex-1 h-full"
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? "text-[#C8102E]" : "text-gray-400"
                }`}
              />
              <span
                className={`text-xs mt-1 ${
                  isActive ? "text-[#C8102E]" : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

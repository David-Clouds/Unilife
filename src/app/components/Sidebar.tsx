import { Home, CheckSquare, MapPin, Calendar, User, Award } from "lucide-react";
import { Link, useLocation } from "react-router";

export function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/app", icon: Home, label: "Inicio" },
    { path: "/app/tasks", icon: CheckSquare, label: "Tareas" },
    { path: "/app/places", icon: MapPin, label: "Lugares" },
    { path: "/app/events", icon: Calendar, label: "Eventos" },
    { path: "/app/profile", icon: User, label: "Perfil" },
  ];

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#C8102E] to-[#8A0C20] rounded-xl flex items-center justify-center">
            <Award className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-800">UniLife</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-[#C8102E] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-[#C8102E] to-[#8A0C20] rounded-lg p-4 text-white">
          <p className="text-sm font-semibold">¡Sigue así!</p>
          <p className="text-xs mt-1 opacity-90">
            Has completado 12 tareas esta semana
          </p>
        </div>
      </div>
    </aside>
  );
}

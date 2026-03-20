import { Outlet } from "react-router";
import { BottomNav } from "./BottomNav";
import { Sidebar } from "./Sidebar";
import { Menu } from "lucide-react";
import backgroundUSMP from "figma:asset/2c0d81b69d9f860bf72594cda18d270194f04a82.png";
import logoUSMP from "/logo.png";

export function Root() {
  return (
    <div 
      className="flex bg-gray-50 min-h-screen relative"
      style={{
        backgroundImage: `url(${backgroundUSMP})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay para mejorar legibilidad */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header superior derecho */}
        <header className="hidden md:flex justify-end items-center p-4 pr-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md flex items-center gap-3 border border-gray-200">
            <img
              src={logoUSMP}
              alt="Logo USMP"
              className="w-6 h-6 object-contain"
            />
            <span className="text-sm font-semibold text-[#8A0C20]">USMP</span>
            <div className="w-px h-5 bg-gray-300"></div>
            <Menu className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Menú</span>
          </div>
        </header>

        <main className="flex-1 pb-20 md:pb-8">
          <Outlet />
        </main>
      </div>
      
      <BottomNav />
    </div>
  );
}
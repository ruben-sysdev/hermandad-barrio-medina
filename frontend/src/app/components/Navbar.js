"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Verificamos la sesión
    const auth = localStorage.getItem("userAuth");
    setIsLoggedIn(auth === "true");
  }, [pathname]);

  // --- CAMBIO CLAVE: Si no está logueado, no renderizamos nada ---
  if (!isLoggedIn) {
    return null;
  }

  const handleLogout = () => {
    document.cookie = "userAuth=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    localStorage.removeItem("userAuth");
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.location.href = "/login";
  };

  const linkStyle = (path) =>
    `px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
      pathname.startsWith(path)
        ? "bg-purple-100 text-purple-700 shadow-sm"
        : "text-slate-500 hover:bg-slate-100"
    }`;

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* LOGO / NOMBRE */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#1a0633] rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="text-white font-black text-xl">H</span>
          </div>
          <div>
            <h1 className="font-black text-slate-900 leading-none text-lg uppercase tracking-tighter">
              Hermandad <span className="text-purple-600">Del Barrio</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Gestión Integral
            </p>
          </div>
        </Link>

        {/* MENÚ DE NAVEGACIÓN */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/hermanos" className={linkStyle("/hermanos")}>Hermanos</Link>
          <Link href="/tunicas" className={linkStyle("/tunicas")}>Túnicas</Link>
          <Link href="/inventario" className={linkStyle("/inventario")}>Inventario</Link>
          <Link href="/costaleros" className={linkStyle("/costaleros")}>Costaleros</Link>
          <Link href="/agenda" className={linkStyle("/agenda")}>Agenda</Link>
        </div>

        {/* ACCIONES */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all border border-red-100"
          >
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Estado de sesión
    const menuRef = useRef(null);

    // 1. Verificar sesión al cargar y cuando cambie la ruta
    useEffect(() => {
        const checkAuth = () => {
            const auth = localStorage.getItem("userAuth");
            setIsLoggedIn(auth === "true");
        };

        checkAuth();
        // Escuchar por si el login ocurre sin refrescar página
        window.addEventListener('storage', checkAuth);
        return () => window.removeEventListener('storage', checkAuth);
    }, [pathname]);

    // Función para cerrar sesión
    const handleLogout = () => {
        localStorage.removeItem("userAuth");
        document.cookie = "userAuth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        window.location.href = "/";
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const enlaces = [
        { nombre: "🏠 Inicio", ruta: "/" },
        { nombre: "👥 Hermanos", ruta: "/hermanos" },
        { nombre: "📅 Agenda", ruta: "/agenda" },
        { nombre: "✨ Semana Santa", ruta: "/semana-santa" },
        { nombre: "👟 Costaleros", ruta: "/costaleros" },
        { nombre: "🧥 Túnicas", ruta: "/tunicas" },
        { nombre: "📦 Inventario", ruta: "/inventario" },
        { nombre: "📜 Historial", ruta: "/historial" },
    ];

    return (
        <nav className="bg-[#1a0633] text-white shadow-2xl sticky top-0 z-50 border-b border-purple-900/40 backdrop-blur-md bg-opacity-95">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-4 group">
                    <img
                        src="/escudo.png"
                        alt="Logo"
                        className="h-12 w-12 object-contain bg-white rounded-full p-1 border-2 border-purple-500/50 group-hover:scale-110 transition-transform"
                        onError={(e) => {
                            e.target.src = "https://via.placeholder.com/50?text=⚜️";
                        }}
                    />

                    <div className="flex flex-col border-l border-purple-500/30 pl-4">
                        <span className="font-serif text-xl md:text-2xl tracking-widest uppercase font-bold text-gray-100">
                            Hermandad <span className="text-purple-400">del Barrio</span>
                        </span>
                    </div>
                </Link>

                {/* EL BOTÓN SOLO SE MUESTRA SI HAY SESIÓN ACTIVA */}
                {isLoggedIn && (
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`flex items-center gap-3 px-5 py-2.5 rounded-full border-2 transition-all duration-300 ${
                                isOpen
                                    ? "bg-white text-[#1a0633] border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                                    : "bg-transparent border-purple-500/30 hover:border-white text-white"
                            }`}
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] hidden md:inline">
                                {isOpen ? "Cerrar" : "Menú de Gestión"}
                            </span>

                            <div className="flex flex-col justify-center items-center w-5 h-3.5 gap-1">
                                <span
                                    className={`h-0.5 w-5 bg-current transition-all ${
                                        isOpen ? "rotate-45 translate-y-1.5" : ""
                                    }`}
                                ></span>
                                <span
                                    className={`h-0.5 w-5 bg-current transition-all ${
                                        isOpen ? "opacity-0" : ""
                                    }`}
                                ></span>
                                <span
                                    className={`h-0.5 w-5 bg-current transition-all ${
                                        isOpen ? "-rotate-45 -translate-y-1.5" : ""
                                    }`}
                                ></span>
                            </div>
                        </button>

                        <div
                            className={`absolute right-0 mt-4 w-72 bg-[#1a0633] border border-purple-500/20 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-4 transition-all duration-500 transform origin-top-right ${
                                isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0 pointer-events-none"
                            }`}
                        >
                            <div className="flex flex-col gap-1.5">
                                {enlaces.map((link) => {
                                    const activa =
                                        pathname === link.ruta ||
                                        (link.ruta !== "/" && pathname.startsWith(link.ruta));

                                    return (
                                        <Link
                                            key={link.ruta}
                                            href={link.ruta}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex items-center px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                                                activa
                                                    ? "bg-purple-600 text-white shadow-lg"
                                                    : "text-purple-100 hover:bg-white/5 hover:translate-x-1"
                                            }`}
                                        >
                                            {link.nombre}
                                        </Link>
                                    );
                                })}

                                <div className="h-px bg-purple-500/20 my-2 mx-4"></div>

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center px-5 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all hover:translate-x-1"
                                >
                                    🚪 Cerrar Sesión
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import LoginPage from "@/app/login/page";

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalHermanos: 0,
        tunicasPrestadas: 0,
        cajasDisponibles: 0,
        cajasOcupadas: 0,
        pagosPendientes: 0,
        eventosSemana: 0
    });

    const [eventosProximos, setEventosProximos] = useState([]);
    const [notificaciones, setNotificaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [errorServidor, setErrorServidor] = useState(false);

    // Definimos cargarDashboard con useCallback para evitar re-renderizados infinitos
    const cargarDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setErrorServidor(false);
            
            const API_BASE = "http://localhost:3001";

            // 1. PETICIÓN A LAS ESTADÍSTICAS REALES
            const statsRes = await fetch(`${API_BASE}/stats/dashboard`);
            if (!statsRes.ok) throw new Error("Error en servidor");
            const dataStats = await statsRes.json();
            setStats(dataStats);

            // 2. CARGAR LISTADOS COMPLEMENTARIOS (Con manejo de errores individual)
            const [evRes, notRes] = await Promise.all([
                fetch(`${API_BASE}/agenda`).catch(() => null), // Cambiado /eventos por /agenda según tus rutas
                fetch(`${API_BASE}/notificaciones`).catch(() => null)
            ]);

            if (evRes?.ok) {
                const evData = await evRes.json();
                setEventosProximos(Array.isArray(evData) ? evData.slice(0, 3) : []);
            }
            
            if (notRes?.ok) {
                const notData = await notRes.json();
                setNotificaciones(Array.isArray(notData) ? notData : []);
            }

        } catch (err) {
            console.error("Error conectando al backend:", err);
            setErrorServidor(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // Verificamos si existe la sesión en el navegador
        const auth = localStorage.getItem("userAuth");
        if (auth === "true") {
            setIsLoggedIn(true);
            cargarDashboard();
        } else {
            setLoading(false);
        }
    }, [cargarDashboard]);

    // Lógica de colores para el diseño
    const colorEvento = (tipo) => {
        const colores = {
            "Ensayo": "bg-emerald-100 text-emerald-700",
            "Igualá": "bg-amber-100 text-amber-700",
            "Culto": "bg-purple-100 text-purple-700",
            "Procesión": "bg-red-100 text-red-700"
        };
        return colores[tipo] || "bg-gray-100 text-gray-700";
    };

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-6 text-slate-900 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* CABECERA DINÁMICA */}
                <div className={`bg-[#1a0633] text-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 transition-all duration-700 ${!isLoggedIn ? 'max-w-2xl mx-auto text-center' : ''}`}>
                    <div className={`flex flex-col ${isLoggedIn ? 'lg:flex-row' : 'items-center'} justify-between gap-8`}>
                        <div className={isLoggedIn ? 'text-center lg:text-left' : 'text-center'}>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                                Gestión <span className="text-purple-400">Hermandad</span>
                            </h1>
                            <p className="mt-3 text-slate-300 font-bold tracking-[0.25em] uppercase text-[10px]">Secretaría · Patrimonio · Organización interna</p>
                        </div>

                        {isLoggedIn && (
                            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                                <Link href="/hermanos" className="bg-white/10 hover:bg-white/20 transition-all rounded-2xl p-4 text-center border border-white/5">
                                    <div className="text-2xl mb-1">👤</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest">Hermanos</div>
                                </Link>
                                <Link href="/tunicas" className="bg-white/10 hover:bg-white/20 transition-all rounded-2xl p-4 text-center border border-white/5">
                                    <div className="text-2xl mb-1">🧥</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest">Túnicas</div>
                                </Link>
                                <Link href="/costaleros" className="bg-white/10 hover:bg-white/20 transition-all rounded-2xl p-4 text-center border border-white/5">
                                    <div className="text-2xl mb-1">🧍</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest">Costaleros</div>
                                </Link>
                                <Link href="/inventario" className="bg-white/10 hover:bg-white/20 transition-all rounded-2xl p-4 text-center border border-white/5">
                                    <div className="text-2xl mb-1">📦</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest">Inventario</div>
                                </Link>
                            </div>
                        )}
                    </div>

                    {!isLoggedIn && (
                        <div className="mt-10 max-w-sm mx-auto bg-white rounded-[2.5rem] p-4 shadow-2xl text-slate-900">
                            <LoginPage onLoginSuccess={() => {
                                localStorage.setItem("userAuth", "true");
                                window.location.reload();
                            }} />
                        </div>
                    )}
                </div>

                {isLoggedIn && (
                    <div className="space-y-8">
                        {/* AVISO SI EL BACKEND ESTÁ APAGADO */}
                        {errorServidor && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-[1.5rem] flex items-center gap-3 animate-pulse">
                                <span>⚠️</span>
                                <p className="text-sm font-bold uppercase tracking-wider">El servidor backend no responde. Ejecuta "npm start" en la carpeta backend.</p>
                            </div>
                        )}

                        {loading ? (
                            <div className="bg-white rounded-[2.5rem] border shadow-sm p-12 text-center">
                                <p className="text-slate-400 font-black tracking-[0.3em] animate-pulse uppercase text-xs">Sincronizando con MariaDB...</p>
                            </div>
                        ) : (
                            <>
                                {/* INDICADORES CON DATOS REALES */}
                                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
                                    {[
                                        { label: "Hermanos", val: stats.totalHermanos, color: "border-purple-700" },
                                        { label: "Túnicas", val: stats.tunicasPrestadas, color: "border-orange-500" },
                                        { label: "Cajas libres", val: stats.cajasDisponibles, color: "border-green-600" },
                                        { label: "Cajas ocupadas", val: stats.cajasOcupadas, color: "border-red-500" },
                                        { label: "Pagos pendientes", val: stats.pagosPendientes, color: "border-amber-500" },
                                        { label: "Eventos semana", val: stats.eventosSemana, color: "border-blue-600" }
                                    ].map((s, i) => (
                                        <div key={i} className={`bg-white p-6 rounded-[2rem] shadow-sm border-b-8 ${s.color}`}>
                                            <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{s.label}</p>
                                            <h2 className="text-4xl font-black text-slate-800 mt-2">{s.val}</h2>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                                    {/* SECCIÓN DE AGENDA */}
                                    <div className="xl:col-span-2 bg-white rounded-[2.5rem] shadow-sm border p-8">
                                        <h2 className="text-2xl font-black text-slate-900 mb-6">Actos y Cultos</h2>
                                        <div className="space-y-4">
                                            {eventosProximos.length === 0 ? (
                                                <div className="text-center py-10 bg-slate-50 rounded-[2rem] text-slate-400 font-bold text-sm italic">Sin eventos próximos</div>
                                            ) : (
                                                eventosProximos.map((ev) => (
                                                    <div key={ev.id} className="border border-slate-100 rounded-2xl p-5">
                                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${colorEvento(ev.tipo)}`}>{ev.tipo}</span>
                                                        <h3 className="text-lg font-black text-slate-900 mt-2">{ev.titulo}</h3>
                                                        <p className="text-xs text-slate-500">{ev.fecha} · {ev.hora}</p>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>

                                    {/* SECCIÓN DE AVISOS */}
                                    <div className="bg-white rounded-[2.5rem] shadow-sm border p-8">
                                        <h2 className="text-2xl font-black text-slate-900 mb-6">Avisos</h2>
                                        <div className="space-y-4">
                                            {notificaciones.length === 0 ? (
                                                <div className="text-center py-10 text-slate-300 font-bold text-sm italic">Sin avisos pendientes</div>
                                            ) : (
                                                notificaciones.map((n, i) => (
                                                    <div key={i} className="border-l-4 border-purple-500 bg-purple-50 rounded-2xl p-5 shadow-sm">
                                                        <p className="text-sm font-black text-slate-900">{n.titulo}</p>
                                                        <p className="text-[11px] text-slate-600 mt-1">{n.descripcion}</p>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
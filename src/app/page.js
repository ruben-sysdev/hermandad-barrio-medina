"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import LoginPage from "@/app/login/page";

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalHermanos: 0,
        tunicasPrestadas: 0,
        cajasDisponibles: 0,
        cajasOcupadas: 0,
        ocupacionCajas: 0,
        pagosPendientes: 0,
        eventosSemana: 0
    });

    const [eventosProximos, setEventosProximos] = useState([]);
    const [notificaciones, setNotificaciones] = useState([]);
    const [servidorOffline, setServidorOffline] = useState(false);
    const [loading, setLoading] = useState(true);
    
    // Estado para controlar la sesión
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const auth = localStorage.getItem("userAuth");
        if (auth === "true") {
            setIsLoggedIn(true);
            cargarDashboard();
        } else {
            setLoading(false);
        }
    }, []);

    const cargarDashboard = async () => {
        try {
            setLoading(true);
            const [statsRes, eventosRes, notificacionesRes] = await Promise.all([
                fetch("http://localhost:3001/stats"),
                fetch("http://localhost:3001/eventos/proximos"),
                fetch("http://localhost:3001/notificaciones")
            ]);

            if (!statsRes.ok || !eventosRes.ok || !notificacionesRes.ok) {
                throw new Error("Servidor no responde correctamente");
            }

            const statsData = await statsRes.json();
            const eventosData = await eventosRes.json();
            const notificacionesData = await notificacionesRes.json();

            setStats(statsData || {});
            setEventosProximos(Array.isArray(eventosData) ? eventosData : []);
            setNotificaciones(Array.isArray(notificacionesData) ? notificacionesData : []);
            setServidorOffline(false);
        } catch (err) {
            console.error("Error:", err);
            setServidorOffline(true);
            setEventosProximos([]);
            setNotificaciones([]);
        } finally {
            setLoading(false);
        }
    };

    const colorEvento = (tipo) => {
        if (tipo === "Ensayo") return "bg-emerald-100 text-emerald-700";
        if (tipo === "Igualá") return "bg-amber-100 text-amber-700";
        if (tipo === "Muda") return "bg-sky-100 text-sky-700";
        if (tipo === "Culto") return "bg-purple-100 text-purple-700";
        if (tipo === "Cabildo") return "bg-blue-100 text-blue-700";
        if (tipo === "Procesión") return "bg-red-100 text-red-700";
        if (tipo === "Reunión") return "bg-slate-100 text-slate-700";
        return "bg-gray-100 text-gray-700";
    };

    const colorNotificacion = (tipo) => {
        if (tipo === "evento_hoy") return "border-emerald-300 bg-emerald-50";
        if (tipo === "cabildo_proximo") return "border-blue-300 bg-blue-50";
        if (tipo === "pagos_pendientes") return "border-amber-300 bg-amber-50";
        if (tipo === "tunicas_prestadas") return "border-purple-300 bg-purple-50";
        return "border-slate-200 bg-white";
    };

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-6 text-slate-900">
            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* CABECERA DINÁMICA */}
                <div className={`bg-[#1a0633] text-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 transition-all duration-700 ${!isLoggedIn ? 'max-w-2xl mx-auto text-center' : ''}`}>
                    <div className={`flex flex-col ${isLoggedIn ? 'lg:flex-row' : 'items-center'} justify-between gap-8`}>
                        <div className={isLoggedIn ? 'text-center lg:text-left' : 'text-center'}>
                            <div className={`flex ${isLoggedIn ? 'justify-center lg:justify-start' : 'justify-center'} mb-4`}>
                                <img
                                    src="/escudo.png"
                                    alt="Escudo"
                                    className={`${isLoggedIn ? 'w-28 h-28 md:w-36 md:h-36' : 'w-40 h-40'} object-contain drop-shadow-2xl transition-all`}
                                    onError={(e) => {
                                        e.target.src = "https://via.placeholder.com/150?text=%E2%9A%9C%EF%B8%8F";
                                    }}
                                />
                            </div>

                            <h1 className={`${isLoggedIn ? 'text-4xl md:text-5xl' : 'text-5xl md:text-6xl'} font-black tracking-tight uppercase`}>
                                Gestión <span className="text-purple-400">Hermandad</span>
                            </h1>

                            <p className="mt-3 text-slate-300 font-bold tracking-[0.25em] uppercase text-[10px]">
                                Secretaría · Patrimonio · Organización interna
                            </p>
                        </div>

                        {/* Accesos rápidos (Solo logueado) */}
                        {isLoggedIn && (
                            <div className="grid grid-cols-2 gap-3 w-full max-w-md animate-in fade-in duration-500">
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

                    {/* Formulario de Login (Si no hay sesión) */}
                    {!isLoggedIn && (
                        <div className="mt-10 max-w-sm mx-auto bg-white rounded-[2.5rem] p-4 shadow-2xl text-slate-900 animate-in zoom-in-95 duration-500">
                            <LoginPage onLoginSuccess={() => {
                                setIsLoggedIn(true);
                                cargarDashboard();
                                // Forzamos recarga para que el Navbar actualice el botón de cerrar sesión
                                window.location.reload(); 
                            }} />
                        </div>
                    )}
                </div>

                {/* CONTENIDO PRIVADO: Estadísticas y Agenda */}
                {isLoggedIn && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-700">
                        {servidorOffline && (
                            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl font-bold text-center animate-pulse">
                                ⚠️ El servidor backend (JSON Server) no está conectado. Las estadísticas pueden no ser reales.
                            </div>
                        )}

                        {loading && !servidorOffline ? (
                            <div className="bg-white rounded-3xl border shadow-sm p-12 text-center">
                                <p className="text-slate-400 font-black tracking-[0.3em] animate-pulse uppercase text-xs">
                                    Sincronizando datos de la hermandad...
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* TARJETAS DE RESUMEN */}
                                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
                                    {[
                                        { label: "Hermanos", val: stats.totalHermanos, color: "border-purple-700" },
                                        { label: "Túnicas", val: stats.tunicasPrestadas, color: "border-orange-500" },
                                        { label: "Cajas libres", val: stats.cajasDisponibles, color: "border-green-600" },
                                        { label: "Cajas ocupadas", val: stats.cajasOcupadas, color: "border-red-500" },
                                        { label: "Pagos pendientes", val: stats.pagosPendientes, color: "border-amber-500" },
                                        { label: "Eventos semana", val: stats.eventosSemana, color: "border-blue-600" }
                                    ].map((s, i) => (
                                        <div
                                            key={i}
                                            className={`bg-white p-6 rounded-[2rem] shadow-sm border-b-8 ${s.color} hover:-translate-y-1 transition-all`}
                                        >
                                            <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">
                                                {s.label}
                                            </p>
                                            <h2 className="text-4xl font-black text-slate-800 mt-2">
                                                {s.val}
                                            </h2>
                                        </div>
                                    ))}
                                </div>

                                {/* BLOQUE CENTRAL (Agenda y Avisos) */}
                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                                    <div className="xl:col-span-2 bg-white rounded-[2rem] shadow-sm border p-6">
                                        <div className="flex justify-between items-center mb-5">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Agenda Próxima</p>
                                                <h2 className="text-2xl font-black text-slate-900">Actos y Cultos</h2>
                                            </div>
                                            <Link href="/agenda" className="bg-[#1a0633] text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-purple-900 transition-colors">
                                                Ver todo
                                            </Link>
                                        </div>

                                        <div className="space-y-3">
                                            {eventosProximos.length === 0 && (
                                                <div className="text-center py-12 bg-slate-50 rounded-[2rem] text-slate-400 font-bold text-sm italic">
                                                    No hay eventos próximos en el tablón
                                                </div>
                                            )}
                                            {eventosProximos.map((ev) => (
                                                <div key={ev.id} className="border border-slate-100 rounded-2xl p-4 hover:border-purple-200 hover:bg-purple-50/30 transition-all">
                                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${colorEvento(ev.tipo)}`}>
                                                                    {ev.tipo}
                                                                </span>
                                                                <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">{ev.paso}</span>
                                                            </div>
                                                            <h3 className="text-lg font-black text-slate-900 leading-tight">{ev.titulo}</h3>
                                                            <p className="text-xs text-slate-500 mt-1 font-medium">{ev.fecha} · {ev.hora} · {ev.lugar || "Casa Hermandad"}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Notificaciones */}
                                    <div className="bg-white rounded-[2rem] shadow-sm border p-6">
                                        <div className="mb-5">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Secretaría</p>
                                            <h2 className="text-2xl font-black text-slate-900">Avisos</h2>
                                        </div>
                                        <div className="space-y-3">
                                            {notificaciones.length === 0 && (
                                                <div className="text-center py-8 text-slate-300 font-bold text-sm">Sin avisos pendientes</div>
                                            )}
                                            {notificaciones.map((n, i) => (
                                                <div key={i} className={`border-l-4 rounded-2xl p-4 shadow-sm ${colorNotificacion(n.tipo)}`}>
                                                    <p className="text-sm font-black text-slate-900">{n.titulo}</p>
                                                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed font-medium">{n.descripcion}</p>
                                                </div>
                                            ))}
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
"use client";
import { useEffect, useMemo, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const API = "http://localhost:3001";

export default function GestionCostaleros() {
    const [view, setView] = useState("pasos");
    const [anio, setAnio] = useState(new Date().getFullYear());
    const [costaleros, setCostaleros] = useState([]);
    const [cuadrillaAnual, setCuadrillaAnual] = useState([]);
    const [cuadrillaAmbosPasos, setCuadrillaAmbosPasos] = useState([]);
    const [pasoActivo, setPasoActivo] = useState("Cristo");
    const [busquedaCenso, setBusquedaCenso] = useState("");

    const [eventos, setEventos] = useState([]);
    const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
    const [cuadrillaEvento, setCuadrillaEvento] = useState([]);
    const [statsEvento, setStatsEvento] = useState(null);
    const [showModalEvento, setShowModalEvento] = useState(false);
    const [showModalFaltistas, setShowModalFaltistas] = useState(false);
    const [faltistas, setFaltistas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fechaSel, setFechaSel] = useState(new Date());

    const [nuevoEvento, setNuevoEvento] = useState({
        titulo: "",
        tipo: "Ensayo",
        fecha: "",
        hora: "21:00",
        paso: "Cristo",
        anio
    });

    const [nuevoCostalero, setNuevoCostalero] = useState({
        nombre: "",
        apellidos: "",
        telefono: "",
        edad: ""
    });

    const [asignacion, setAsignacion] = useState({
        costalero_id: "",
        posicion: "1",
        suplemento: "0"
    });

    const añosDisponibles = Array.from({ length: 8 }, (_, i) => new Date().getFullYear() - 2 + i);

    useEffect(() => {
        fetchCostaleros();
    }, []);

    useEffect(() => {
        setNuevoEvento((prev) => ({ ...prev, anio }));
    }, [anio]);

    useEffect(() => {
        if (view === "pasos") fetchCuadrillaAnual();
        if (view === "ambos") fetchAmbosPasos();
        if (view === "ensayos") fetchEventos();
    }, [anio, pasoActivo, view]);

    const fetchCostaleros = async () => {
        try {
            const res = await fetch(`${API}/costaleros/costaleros-todos`);
            const data = await res.json();
            setCostaleros(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error al cargar costaleros:", err);
            setCostaleros([]);
        }
    };

    const fetchCuadrillaAnual = async () => {
        try {
            const res = await fetch(`${API}/costaleros/cuadrillas/${anio}/${pasoActivo}`);
            const data = await res.json();
            setCuadrillaAnual(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error al cargar cuadrilla anual:", err);
            setCuadrillaAnual([]);
        }
    };

    const fetchAmbosPasos = async () => {
        try {
            const [resC, resV] = await Promise.all([
                fetch(`${API}/costaleros/cuadrillas/${anio}/Cristo`),
                fetch(`${API}/costaleros/cuadrillas/${anio}/Virgen`)
            ]);

            const dataC = await resC.json();
            const dataV = await resV.json();

            setCuadrillaAmbosPasos([
                ...(Array.isArray(dataC) ? dataC : []),
                ...(Array.isArray(dataV) ? dataV : [])
            ]);
        } catch (err) {
            console.error("Error al cargar ambos pasos:", err);
            setCuadrillaAmbosPasos([]);
        }
    };

    const fetchEventos = async () => {
        try {
            const res = await fetch(`${API}/eventos/${anio}`);
            const data = await res.json();
            setEventos(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error al obtener eventos:", err);
            setEventos([]);
        }
    };

    const fetchFaltistas = async () => {
        try {
            const res = await fetch(`${API}/costaleros/faltistas/${anio}`);
            const data = await res.json();
            setFaltistas(Array.isArray(data) ? data : []);
            setShowModalFaltistas(true);
        } catch (err) {
            console.error("Error al cargar faltistas:", err);
            setFaltistas([]);
        }
    };

    const seleccionarEvento = async (evento) => {
    setLoading(true);
    setEventoSeleccionado(evento);

    try {
        const [resCuadrilla, resStats] = await Promise.all([
            fetch(`${API}/eventos/cuadrillas/${anio}/${evento.paso}/${evento.id}`),
            fetch(`${API}/eventos/stats/${evento.id}`)
        ]);

        const rawCuadrilla = await resCuadrilla.text();
        const rawStats = await resStats.text();

        let dataCuadrilla = [];
        let dataStats = null;

        try {
            dataCuadrilla = rawCuadrilla ? JSON.parse(rawCuadrilla) : [];
        } catch {
            console.error("Respuesta NO JSON en cuadrilla:", rawCuadrilla);
            dataCuadrilla = [];
        }

        try {
            dataStats = rawStats ? JSON.parse(rawStats) : null;
        } catch {
            console.error("Respuesta NO JSON en stats:", rawStats);
            dataStats = null;
        }

        if (!resCuadrilla.ok) {
            console.error("Error cuadrilla:", rawCuadrilla);
        }

        if (!resStats.ok) {
            console.error("Error stats:", rawStats);
        }

        setCuadrillaEvento(Array.isArray(dataCuadrilla) ? dataCuadrilla : []);
        setStatsEvento(dataStats || null);
    } catch (err) {
        console.error("Error al seleccionar evento:", err);
        setCuadrillaEvento([]);
        setStatsEvento(null);
    } finally {
        setLoading(false);
    }
};

    const guardarCostalero = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${API}/costaleros/costaleros-nuevo`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuevoCostalero)
            });

            const data = await res.json();

            if (res.ok) {
                setNuevoCostalero({ nombre: "", apellidos: "", telefono: "", edad: "" });
                fetchCostaleros();
            } else {
                alert(data.error || "Error al crear costalero");
            }
        } catch (err) {
            console.error("Error al guardar costalero:", err);
        }
    };

    const asignarAPaso = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${API}/costaleros/cuadrillas`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    costalero_id: asignacion.costalero_id,
                    posicion: asignacion.posicion,
                    suplemento: asignacion.suplemento,
                    anio,
                    paso: pasoActivo
                })
            });

            const data = await res.json();

            if (res.ok) {
                setAsignacion({ costalero_id: "", posicion: "1", suplemento: "0" });
                setBusquedaCenso("");
                fetchCuadrillaAnual();
            } else {
                alert(data.error || "Error al asignar costalero");
            }
        } catch (err) {
            console.error("Error al asignar costalero:", err);
        }
    };

    const quitarDeCuadrilla = async (costaleroId, paso) => {
        if (!window.confirm("¿Quitar este costalero de la cuadrilla?")) return;

        try {
            const res = await fetch(`${API}/costaleros/cuadrillas/${anio}/${paso}/${costaleroId}`, {
                method: "DELETE"
            });

            const data = await res.json();

            if (res.ok) {
                if (view === "pasos") fetchCuadrillaAnual();
                if (view === "ambos") fetchAmbosPasos();
            } else {
                alert(data.error || "Error al quitar costalero");
            }
        } catch (err) {
            console.error("Error al quitar de cuadrilla:", err);
        }
    };

    const crearEvento = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${API}/eventos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...nuevoEvento, anio })
            });

            const data = await res.json();

            if (res.ok) {
                setShowModalEvento(false);
                setNuevoEvento({
                    titulo: "",
                    tipo: "Ensayo",
                    fecha: "",
                    hora: "21:00",
                    paso: "Cristo",
                    anio
                });
                fetchEventos();
            } else {
                alert(data.error || "Error al crear evento");
            }
        } catch (err) {
            console.error("Error al crear evento:", err);
        }
    };

    const eliminarEvento = async (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar esta cita?")) return;

        try {
            const res = await fetch(`${API}/eventos/${id}`, { method: "DELETE" });
            const data = await res.json();

            if (res.ok) {
                if (eventoSeleccionado?.id === id) {
                    setEventoSeleccionado(null);
                    setCuadrillaEvento([]);
                    setStatsEvento(null);
                }
                fetchEventos();
            } else {
                alert(data.error || "Error al eliminar evento");
            }
        } catch (err) {
            console.error("Error al eliminar evento:", err);
        }
    };

    const actualizarAsistencia = async (costaleroId, valor) => {
        if (!eventoSeleccionado) return;

        try {
            const res = await fetch(`${API}/eventos/asistencia`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    evento_id: eventoSeleccionado.id,
                    costalero_id: costaleroId,
                    asistio: valor
                })
            });

            const data = await res.json();

            if (res.ok) {
                setCuadrillaEvento((prev) =>
                    prev.map((c) =>
                        c.costalero_id === costaleroId ? { ...c, asistio: valor } : c
                    )
                );
                seleccionarEvento(eventoSeleccionado);
            } else {
                alert(data.error || "Error al actualizar asistencia");
            }
        } catch (err) {
            console.error("Error al actualizar asistencia:", err);
        }
    };

    const costalerosSugeridos = costaleros
        .filter((c) =>
            `${c.nombre} ${c.apellidos}`.toLowerCase().includes(busquedaCenso.toLowerCase())
        )
        .slice(0, 5);

    const eventosDia = useMemo(() => {
        const fechaTexto = fechaSel.toISOString().slice(0, 10);
        return eventos.filter((ev) => ev.fecha === fechaTexto);
    }, [eventos, fechaSel]);

    const tileClassName = ({ date, view }) => {
        if (view !== "month") return "";
        const fechaTexto = date.toISOString().slice(0, 10);
        const eventosFecha = eventos.filter((ev) => ev.fecha === fechaTexto);

        if (eventosFecha.some((ev) => ev.tipo === "Igualá")) return "bg-amber-100 rounded-xl";
        if (eventosFecha.some((ev) => ev.tipo === "Muda")) return "bg-sky-100 rounded-xl";
        if (eventosFecha.some((ev) => ev.tipo === "Ensayo")) return "bg-emerald-100 rounded-xl";
        return "";
    };

    const renderTablaCuadrilla = (listaRender, modoEnsayo = false) =>
        [1, 2, 3, 4, 5, 6].map((num) => {
            const gente = listaRender.filter((item) => Number(item.posicion) === num);
            if (gente.length === 0) return null;

            return (
                <div key={num} className="mb-4">
                    <div className="bg-slate-800 p-2 px-4 rounded-t-xl text-[10px] font-bold text-white uppercase flex justify-between">
                        <span>Trabajadera {num}</span>
                        <span>{gente.length} costaleros</span>
                    </div>

                    <div className="bg-white border rounded-b-xl overflow-hidden shadow-sm">
                        <table className="w-full text-sm">
                            <tbody>
                                {gente.map((h, index) => (
                                        <tr
                                            key={h.id || `${h.costalero_id}-${h.paso || pasoActivo}-${num}-${index}`}
                                            className="border-b last:border-0"
                                        >
                                        <td className="p-3 font-bold">{h.nombre} {h.apellidos}</td>
                                        <td className="p-3 text-slate-500 text-xs">📞 {h.telefono || "Sin teléfono"}</td>
                                        <td className="p-3 text-right">
                                            {modoEnsayo ? (
                                                <select
                                                    value={h.asistio}
                                                    onChange={(e) => actualizarAsistencia(h.costalero_id, e.target.value)}
                                                    className={`text-[10px] font-black uppercase p-2 rounded-xl border-none ring-1 ring-inset outline-none transition-all cursor-pointer ${
                                                        h.asistio === "Asistió"
                                                            ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                                                            : h.asistio === "Falta Justificada"
                                                            ? "bg-amber-50 text-amber-700 ring-amber-200"
                                                            : h.asistio === "Falta Injustificada"
                                                            ? "bg-red-50 text-red-700 ring-red-200"
                                                            : "bg-slate-100 text-slate-600 ring-slate-200"
                                                    }`}
                                                >
                                                    <option value="Pendiente">Pendiente</option>
                                                    <option value="Asistió">Asistió</option>
                                                    <option value="Falta Justificada">Falta Justificada</option>
                                                    <option value="Falta Injustificada">Falta Injustificada</option>
                                                </select>
                                            ) : (
                                                <div className="flex items-center justify-end gap-2">
                                                    {Number(h.suplemento) > 0 && (
                                                        <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-[10px] font-black">
                                                            +{h.suplemento} cm
                                                        </span>
                                                    )}
                                                    <button
                                                        onClick={() => quitarDeCuadrilla(h.costalero_id, h.paso || pasoActivo)}
                                                        className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-lg text-[10px] font-black transition-all"
                                                    >
                                                        QUITAR
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        });

    return (
        <div className="p-4 md:p-8 bg-slate-50 min-h-screen font-sans text-slate-900">
            <div className="max-w-7xl mx-auto">
                <header className="bg-[#1a0633] p-6 rounded-[2rem] shadow-xl text-white mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-black uppercase italic text-purple-400 tracking-tighter">
                            Gestión de Costaleros
                        </h1>
                        <p className="text-slate-300 text-sm uppercase tracking-widest">
                            Cuadrillas, ensayos y asistencia
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center">
                        <button onClick={() => setView("pasos")} className={`px-4 py-2 rounded-xl text-[10px] font-bold ${view === "pasos" ? "bg-purple-500 text-white" : "bg-white/10"}`}>PASOS</button>
                        <button onClick={() => setView("ambos")} className={`px-4 py-2 rounded-xl text-[10px] font-bold ${view === "ambos" ? "bg-purple-500 text-white" : "bg-white/10"}`}>AMBOS</button>
                        <button onClick={() => setView("ensayos")} className={`px-4 py-2 rounded-xl text-[10px] font-bold ${view === "ensayos" ? "bg-purple-500 text-white" : "bg-white/10"}`}>ENSAYOS</button>
                        <button onClick={fetchFaltistas} className="px-4 py-2 rounded-xl text-[10px] font-bold bg-red-500 text-white">FALTISTAS</button>
                    </div>
                </header>

                <div className="mb-6 flex flex-col md:flex-row gap-4 justify-between">
                    <div className="flex gap-2 flex-wrap">
                        {añosDisponibles.map((a) => (
                            <button
                                key={a}
                                onClick={() => setAnio(a)}
                                className={`px-4 py-2 rounded-xl font-bold text-xs ${
                                    Number(anio) === Number(a) ? "bg-slate-900 text-white" : "bg-white border"
                                }`}
                            >
                                {a}
                            </button>
                        ))}
                    </div>

                    {(view === "pasos" || view === "ambos") && (
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPasoActivo("Cristo")}
                                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                                    pasoActivo === "Cristo" ? "bg-indigo-600 text-white" : "bg-white border"
                                }`}
                            >
                                CRISTO
                            </button>
                            <button
                                onClick={() => setPasoActivo("Virgen")}
                                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                                    pasoActivo === "Virgen" ? "bg-pink-600 text-white" : "bg-white border"
                                }`}
                            >
                                VIRGEN
                            </button>
                        </div>
                    )}
                </div>

                {view !== "ensayos" ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-3xl p-6 border shadow-sm space-y-6">
                            <form onSubmit={guardarCostalero} className="space-y-3">
                                <h2 className="font-black text-slate-800">Nuevo Costalero</h2>
                                <input className="w-full border p-3 rounded-xl" placeholder="Nombre" value={nuevoCostalero.nombre} onChange={(e) => setNuevoCostalero({ ...nuevoCostalero, nombre: e.target.value })} />
                                <input className="w-full border p-3 rounded-xl" placeholder="Apellidos" value={nuevoCostalero.apellidos} onChange={(e) => setNuevoCostalero({ ...nuevoCostalero, apellidos: e.target.value })} />
                                <input className="w-full border p-3 rounded-xl" placeholder="Teléfono" value={nuevoCostalero.telefono} onChange={(e) => setNuevoCostalero({ ...nuevoCostalero, telefono: e.target.value })} />
                                <input className="w-full border p-3 rounded-xl" placeholder="Edad" value={nuevoCostalero.edad} onChange={(e) => setNuevoCostalero({ ...nuevoCostalero, edad: e.target.value })} />
                                <button className="w-full bg-slate-900 text-white p-3 rounded-xl font-black">GUARDAR COSTALERO</button>
                            </form>

                            <form onSubmit={asignarAPaso} className="space-y-3">
                                <h2 className="font-black text-slate-800">Asignar a {pasoActivo}</h2>
                                <input
                                    className="w-full border p-3 rounded-xl"
                                    placeholder="Buscar costalero..."
                                    value={busquedaCenso}
                                    onChange={(e) => setBusquedaCenso(e.target.value)}
                                />
                                {busquedaCenso && costalerosSugeridos.length > 0 && (
                                    <div className="border rounded-xl overflow-hidden">
                                        {costalerosSugeridos.map((c) => (
                                            <button
                                                type="button"
                                                key={c.id}
                                                onClick={() => {
                                                    setAsignacion({ ...asignacion, costalero_id: c.id });
                                                    setBusquedaCenso(`${c.nombre} ${c.apellidos}`);
                                                }}
                                                className="block w-full text-left px-3 py-2 border-b last:border-0 hover:bg-slate-50"
                                            >
                                                {c.nombre} {c.apellidos}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <select
                                    className="w-full border p-3 rounded-xl"
                                    value={asignacion.posicion}
                                    onChange={(e) => setAsignacion({ ...asignacion, posicion: e.target.value })}
                                >
                                    {[1, 2, 3, 4, 5, 6].map((n) => (
                                        <option key={n} value={n}>Trabajadera {n}</option>
                                    ))}
                                </select>
                                <input
                                    className="w-full border p-3 rounded-xl"
                                    placeholder="Suplemento"
                                    value={asignacion.suplemento}
                                    onChange={(e) => setAsignacion({ ...asignacion, suplemento: e.target.value })}
                                />
                                <button className="w-full bg-indigo-600 text-white p-3 rounded-xl font-black">ASIGNAR</button>
                            </form>
                        </div>

                        <div className="lg:col-span-2">
                            {view === "pasos" && renderTablaCuadrilla(cuadrillaAnual, false)}
                            {view === "ambos" && renderTablaCuadrilla(cuadrillaAmbosPasos, false)}
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        <div className="space-y-6">
                            <div className="bg-white rounded-3xl p-6 border shadow-sm">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="font-black text-slate-800">Calendario</h2>
                                    <button
                                        onClick={() => setShowModalEvento(true)}
                                        className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-black"
                                    >
                                        NUEVA CITA
                                    </button>
                                </div>

                                <Calendar
                                    onChange={setFechaSel}
                                    value={fechaSel}
                                    tileClassName={tileClassName}
                                />

                                <div className="mt-4 space-y-2 text-xs font-bold">
                                    <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-emerald-100 inline-block" /> Ensayo</div>
                                    <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-amber-100 inline-block" /> Igualá</div>
                                    <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-sky-100 inline-block" /> Muda</div>
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl p-6 border shadow-sm">
                                <h2 className="font-black text-slate-800 mb-4">Citas del día</h2>
                                <div className="space-y-3">
                                    {eventosDia.length === 0 && (
                                        <p className="text-sm text-slate-400">No hay citas en la fecha seleccionada.</p>
                                    )}
                                    {eventosDia.map((ev) => (
                                        <div
                                            key={ev.id}
                                            className={`w-full p-4 rounded-2xl border transition-all ${
                                                eventoSeleccionado?.id === ev.id
                                                    ? "border-indigo-500 bg-indigo-50"
                                                    : "border-slate-200 bg-white hover:bg-slate-50"
                                            }`}
                                        >
                                            <div className="flex justify-between items-start gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => seleccionarEvento(ev)}
                                                    className="flex-1 text-left"
                                                >
                                                    <p className="text-[10px] uppercase font-black text-slate-400">{ev.tipo}</p>
                                                    <p className="font-bold">{ev.titulo}</p>
                                                    <p className="text-xs text-slate-500">{ev.hora} · {ev.paso}</p>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => eliminarEvento(ev.id)}
                                                    className="text-red-500 text-xs font-black"
                                                >
                                                    BORRAR
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="xl:col-span-2 space-y-6">
                            {eventoSeleccionado ? (
                                <>
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                        <div className="bg-white rounded-2xl p-4 border">
                                            <p className="text-xs text-slate-400 font-black uppercase">Total</p>
                                            <p className="text-2xl font-black">{statsEvento?.total_costaleros || 0}</p>
                                        </div>
                                        <div className="bg-white rounded-2xl p-4 border">
                                            <p className="text-xs text-slate-400 font-black uppercase">Asistieron</p>
                                            <p className="text-2xl font-black text-emerald-600">{statsEvento?.asistentes || 0}</p>
                                        </div>
                                        <div className="bg-white rounded-2xl p-4 border">
                                            <p className="text-xs text-slate-400 font-black uppercase">Justificadas</p>
                                            <p className="text-2xl font-black text-amber-600">{statsEvento?.justificadas || 0}</p>
                                        </div>
                                        <div className="bg-white rounded-2xl p-4 border">
                                            <p className="text-xs text-slate-400 font-black uppercase">Injustificadas</p>
                                            <p className="text-2xl font-black text-red-600">{statsEvento?.injustificadas || 0}</p>
                                        </div>
                                        <div className="bg-white rounded-2xl p-4 border">
                                            <p className="text-xs text-slate-400 font-black uppercase">Pendientes</p>
                                            <p className="text-2xl font-black text-slate-600">{statsEvento?.pendientes || 0}</p>
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
                                        <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                                            <div>
                                                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                                                    {eventoSeleccionado.paso} · {eventoSeleccionado.tipo}
                                                </p>
                                                <h2 className="text-3xl font-bold tracking-tight">{eventoSeleccionado.titulo}</h2>
                                            </div>
                                            <div className="bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md text-center">
                                                <p className="text-2xl font-black">{cuadrillaEvento.length}</p>
                                                <p className="text-[8px] font-bold uppercase text-indigo-300">Costaleros</p>
                                            </div>
                                        </div>

                                        <div className="p-6">
                                            {loading ? (
                                                <div className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest">
                                                    Cargando cuadrilla...
                                                </div>
                                            ) : (
                                                renderTablaCuadrilla(cuadrillaEvento, true)
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="bg-white rounded-3xl p-12 border shadow-sm text-center text-slate-400 font-bold">
                                    Selecciona una cita en el calendario o en la lista del día.
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {showModalEvento && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-3xl p-6 w-full max-w-lg">
                            <h2 className="text-xl font-black mb-4">Nueva cita</h2>
                            <form onSubmit={crearEvento} className="space-y-3">
                                <input className="w-full border p-3 rounded-xl" placeholder="Título" value={nuevoEvento.titulo} onChange={(e) => setNuevoEvento({ ...nuevoEvento, titulo: e.target.value })} />
                                <select className="w-full border p-3 rounded-xl" value={nuevoEvento.tipo} onChange={(e) => setNuevoEvento({ ...nuevoEvento, tipo: e.target.value })}>
                                    <option value="Ensayo">Ensayo</option>
                                    <option value="Igualá">Igualá</option>
                                    <option value="Muda">Muda</option>
                                </select>
                                <input type="date" className="w-full border p-3 rounded-xl" value={nuevoEvento.fecha} onChange={(e) => setNuevoEvento({ ...nuevoEvento, fecha: e.target.value })} />
                                <input type="time" className="w-full border p-3 rounded-xl" value={nuevoEvento.hora} onChange={(e) => setNuevoEvento({ ...nuevoEvento, hora: e.target.value })} />
                                <select className="w-full border p-3 rounded-xl" value={nuevoEvento.paso} onChange={(e) => setNuevoEvento({ ...nuevoEvento, paso: e.target.value })}>
                                    <option value="Cristo">Cristo</option>
                                    <option value="Virgen">Virgen</option>
                                </select>
                                <div className="flex gap-2 justify-end">
                                    <button type="button" onClick={() => setShowModalEvento(false)} className="px-4 py-2 rounded-xl border">Cancelar</button>
                                    <button className="px-4 py-2 rounded-xl bg-slate-900 text-white font-black">Guardar</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {showModalFaltistas && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-3xl p-6 w-full max-w-5xl max-h-[85vh] overflow-auto">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-black">Faltistas frecuentes {anio}</h2>
                                <button onClick={() => setShowModalFaltistas(false)} className="px-4 py-2 border rounded-xl">Cerrar</button>
                            </div>

                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-slate-400">
                                        <th className="p-3">Costalero</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Asistencias</th>
                                        <th className="p-3">Justificadas</th>
                                        <th className="p-3">Injustificadas</th>
                                        <th className="p-3">Pendientes</th>
                                        <th className="p-3">% Asistencia</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {faltistas.map((f) => (
                                        <tr key={f.id} className="border-b last:border-0">
                                            <td className="p-3 font-bold">{f.nombre} {f.apellidos}</td>
                                            <td className="p-3">{f.total_citas}</td>
                                            <td className="p-3 text-emerald-700 font-bold">{f.asistencias}</td>
                                            <td className="p-3 text-amber-700 font-bold">{f.justificadas}</td>
                                            <td className="p-3 text-red-700 font-bold">{f.injustificadas}</td>
                                            <td className="p-3 text-slate-600 font-bold">{f.pendientes}</td>
                                            <td className="p-3">{f.porcentaje_asistencia}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
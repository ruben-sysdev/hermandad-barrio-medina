"use client";
import { useEffect, useMemo, useState } from "react";

export default function TunicasPage() {
    const [tunicas, setTunicas] = useState([]);
    const [hermanos, setHermanos] = useState([]);
    const [cajas, setCajas] = useState([]);
    const [stats, setStats] = useState({
        tunicasPrestadas: 0,
        cajasDisponibles: 0,
        cajasOcupadas: 0
    });

    const [busqueda, setBusqueda] = useState("");
    const [filtroCaja, setFiltroCaja] = useState("");

    const [formData, setFormData] = useState({
        hermano_id: "",
        caja_id: "",
        estado: "Prestada",
        descripcion: ""
    });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [r1, r2, r3, r4] = await Promise.all([
                fetch("http://localhost:3001/tunicas"),
                fetch("http://localhost:3001/hermanos"),
                fetch("http://localhost:3001/tunicas/cajas"),
                fetch("http://localhost:3001/tunicas/stats")
            ]);

            const d1 = await r1.json();
            const d2 = await r2.json();
            const d3 = await r3.json();
            const d4 = await r4.json();

            setTunicas(Array.isArray(d1) ? d1 : []);
            setHermanos(Array.isArray(d2) ? d2 : []);
            setCajas(Array.isArray(d3) ? d3 : []);
            setStats(d4 || {
                tunicasPrestadas: 0,
                cajasDisponibles: 0,
                cajasOcupadas: 0
            });
        } catch (err) {
            console.error("Error cargando datos:", err);
            setTunicas([]);
            setHermanos([]);
            setCajas([]);
        }
    };

    const registrarTunica = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:3001/tunicas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (res.ok) {
                setFormData({
                    hermano_id: "",
                    caja_id: "",
                    estado: "Prestada",
                    descripcion: ""
                });
                cargarDatos();
            } else {
                alert(data.error || "Error al registrar túnica");
            }
        } catch (err) {
            console.error(err);
            alert("Error al conectar con el servidor");
        }
    };

    const devolverTunica = async (id) => {
        if (!window.confirm("¿Seguro que quieres devolver esta túnica?")) return;

        try {
            const res = await fetch(`http://localhost:3001/tunicas/${id}`, {
                method: "DELETE"
            });

            const data = await res.json();

            if (res.ok) {
                cargarDatos();
            } else {
                alert(data.error || "Error al devolver túnica");
            }
        } catch (err) {
            console.error(err);
            alert("Error al conectar con el servidor");
        }
    };

    const estadoClase = (estado) => {
        if (estado === "Prestada") return "bg-green-100 text-green-700";
        if (estado === "En Casa Hermandad") return "bg-blue-100 text-blue-700";
        if (estado === "En Lavandería") return "bg-amber-100 text-amber-700";
        return "bg-gray-100 text-gray-700";
    };

    const tunicasFiltradas = useMemo(() => {
        return tunicas.filter((t) => {
            const texto = `${t.nombre || ""} ${t.apellidos || ""} ${t.numero_caja || ""}`.toLowerCase();
            const coincideBusqueda = texto.includes(busqueda.toLowerCase());
            const coincideCaja = filtroCaja ? String(t.numero_caja) === filtroCaja : true;
            return coincideBusqueda && coincideCaja;
        });
    }, [tunicas, busqueda, filtroCaja]);

    const cajasDisponibles = cajas.filter((c) => c.estado === "Disponible");

    return (
        <div className="p-8 bg-slate-50 min-h-screen text-slate-900">
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="bg-[#1a0633] text-white rounded-3xl p-8 shadow-xl">
                    <h1 className="text-4xl font-black text-purple-400 uppercase tracking-tight">
                        Gestión de Túnicas
                    </h1>
                    <p className="text-slate-300 mt-2">Asignación, control y devolución de túnicas</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-2xl border p-5 shadow-sm">
                        <p className="text-xs uppercase font-black text-slate-400">Túnicas prestadas</p>
                        <p className="text-3xl font-black text-indigo-700">{stats.tunicasPrestadas}</p>
                    </div>

                    <div className="bg-white rounded-2xl border p-5 shadow-sm">
                        <p className="text-xs uppercase font-black text-slate-400">Cajas disponibles</p>
                        <p className="text-3xl font-black text-green-600">{stats.cajasDisponibles}</p>
                    </div>

                    <div className="bg-white rounded-2xl border p-5 shadow-sm">
                        <p className="text-xs uppercase font-black text-slate-400">Cajas ocupadas</p>
                        <p className="text-3xl font-black text-red-600">{stats.cajasOcupadas}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-3xl border shadow-sm p-6">
                        <h2 className="text-xl font-black mb-4">Asignar túnica</h2>

                        <form onSubmit={registrarTunica} className="space-y-4">
                            <div>
                                <label className="text-xs font-black uppercase text-slate-400">Hermano</label>
                                <select
                                    className="w-full border p-3 rounded-xl mt-1"
                                    value={formData.hermano_id}
                                    onChange={(e) => setFormData({ ...formData, hermano_id: e.target.value })}
                                    required
                                >
                                    <option value="">Selecciona un hermano</option>
                                    {hermanos.map((h) => (
                                        <option key={h.id} value={h.id}>
                                            {h.numero_hermano ? `${h.numero_hermano} - ` : ""}{h.nombre} {h.apellidos}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-black uppercase text-slate-400">Caja</label>
                                <select
                                    className="w-full border p-3 rounded-xl mt-1"
                                    value={formData.caja_id}
                                    onChange={(e) => setFormData({ ...formData, caja_id: e.target.value })}
                                    required
                                >
                                    <option value="">Selecciona una caja</option>
                                    {cajasDisponibles.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            Caja {c.numero_caja}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-black uppercase text-slate-400">Estado</label>
                                <select
                                    className="w-full border p-3 rounded-xl mt-1"
                                    value={formData.estado}
                                    onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                                    required
                                >
                                    <option value="Prestada">Prestada</option>
                                    <option value="En Casa Hermandad">En Casa Hermandad</option>
                                    <option value="En Lavandería">En Lavandería</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-black uppercase text-slate-400">Descripción</label>
                                <textarea
                                    className="w-full border p-3 rounded-xl mt-1"
                                    rows="3"
                                    placeholder="Observaciones..."
                                    value={formData.descripcion}
                                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                                />
                            </div>

                            <button className="w-full bg-slate-900 text-white p-3 rounded-xl font-black">
                                REGISTRAR TÚNICA
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-3xl border shadow-sm p-6">
                        <div className="flex flex-col md:flex-row gap-3 mb-5">
                            <input
                                type="text"
                                placeholder="Buscar por hermano o número de caja..."
                                className="flex-1 border p-3 rounded-xl"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />

                            <input
                                type="number"
                                placeholder="Filtrar por caja"
                                className="border p-3 rounded-xl md:w-56"
                                value={filtroCaja}
                                onChange={(e) => setFiltroCaja(e.target.value)}
                            />
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b bg-slate-50 text-xs uppercase text-slate-400">
                                        <th className="p-4">Caja</th>
                                        <th className="p-4">Hermano</th>
                                        <th className="p-4">Estado</th>
                                        <th className="p-4">Descripción</th>
                                        <th className="p-4 text-right">Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tunicasFiltradas.map((t) => (
                                        <tr key={t.id} className="border-b last:border-0">
                                            <td className="p-4 font-black text-indigo-700">#{t.numero_caja}</td>
                                            <td className="p-4">
                                                <div className="font-bold">{t.nombre} {t.apellidos}</div>
                                                {t.numero_hermano && (
                                                    <div className="text-xs text-slate-400">Hermano nº {t.numero_hermano}</div>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-black ${estadoClase(t.estado_tunica)}`}>
                                                    {t.estado_tunica}
                                                </span>
                                            </td>
                                            <td className="p-4 text-sm text-slate-600">{t.descripcion || "-"}</td>
                                            <td className="p-4 text-right">
                                                <button
                                                    onClick={() => devolverTunica(t.id)}
                                                    className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-xl text-xs font-black transition-all"
                                                >
                                                    DEVOLVER
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {tunicasFiltradas.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="p-8 text-center text-slate-400">
                                                No hay túnicas que mostrar
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => window.print()}
                                className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-black"
                            >
                                IMPRIMIR LISTADO
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
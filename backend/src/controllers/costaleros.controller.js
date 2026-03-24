const db = require('../config/db');

// Obtener todos los costaleros (Censo general)
const getAllCostaleros = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM maestro_costaleros ORDER BY apellidos ASC, nombre ASC"
        );
        res.json(rows);
    } catch (err) {
        console.error("Error en getAllCostaleros:", err);
        res.status(500).json({ error: "Error al obtener costaleros" });
    }
};

// Obtener cuadrilla por año y paso (Esta es la que llena la tabla de la derecha)
const getCuadrillaByAnioPaso = async (req, res) => {
    const { anio, paso } = req.params;

    if (!anio || !paso) {
        return res.status(400).json({ error: "Los parámetros anio y paso son obligatorios" });
    }

    try {
        const query = `
            SELECT 
                ap.*,
                mc.nombre,
                mc.apellidos,
                mc.telefono,
                mc.edad
            FROM asignacion_pasos ap
            JOIN maestro_costaleros mc ON ap.costalero_id = mc.id
            WHERE ap.anio = ?
              AND LOWER(TRIM(ap.paso)) = LOWER(TRIM(?))
            ORDER BY CAST(ap.posicion AS UNSIGNED) ASC, mc.apellidos ASC, mc.nombre ASC
        `;

        const [rows] = await db.query(query, [anio, paso]);
        res.json(rows || []);
    } catch (err) {
        console.error("Error en getCuadrillaByAnioPaso:", err);
        res.status(500).json({ error: "Error al obtener la cuadrilla" });
    }
};

// Crear nuevo costalero (Formulario de la izquierda)
const createCostalero = async (req, res) => {
    const { nombre, apellidos, telefono, edad } = req.body;

    if (!nombre || !apellidos) {
        return res.status(400).json({ error: "Nombre y apellidos obligatorios" });
    }

    try {
        const [result] = await db.query(
            "INSERT INTO maestro_costaleros (nombre, apellidos, telefono, edad) VALUES (?, ?, ?, ?)",
            [nombre, apellidos, telefono || null, edad || null]
        );

        res.status(201).json({
            message: "Costalero creado con éxito",
            id: result.insertId
        });
    } catch (err) {
        console.error("Error en createCostalero:", err);
        res.status(500).json({ error: "Error al crear el costalero" });
    }
};

// Asignar costalero a un paso (Vincula el censo con un año/paso concreto)
const createAsignacionCuadrilla = async (req, res) => {
    const { costalero_id, anio, paso, posicion, suplemento } = req.body;

    if (!costalero_id || !anio || !paso || posicion === undefined) {
        return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    try {
        // Verificar si ya existe esa asignación específica
        const [existe] = await db.query(
            "SELECT id FROM asignacion_pasos WHERE costalero_id = ? AND anio = ? AND LOWER(TRIM(paso)) = LOWER(TRIM(?)) LIMIT 1",
            [costalero_id, anio, paso]
        );

        if (existe.length > 0) {
            return res.status(400).json({ error: "Este costalero ya está asignado a este paso" });
        }

        const [result] = await db.query(
            "INSERT INTO asignacion_pasos (costalero_id, anio, paso, posicion, suplemento) VALUES (?, ?, ?, ?, ?)",
            [costalero_id, anio, paso, posicion, suplemento || 0]
        );

        res.status(201).json({ message: "Asignación realizada", id: result.insertId });
    } catch (err) {
        console.error("Error en createAsignacionCuadrilla:", err);
        res.status(500).json({ error: "Error al realizar la asignación" });
    }
};

// Quitar costalero de una cuadrilla
const deleteAsignacionCuadrilla = async (req, res) => {
    const { anio, paso, costalero_id } = req.params;

    try {
        const [result] = await db.query(
            "DELETE FROM asignacion_pasos WHERE anio = ? AND LOWER(TRIM(paso)) = LOWER(TRIM(?)) AND costalero_id = ?",
            [anio, paso, costalero_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Asignación no encontrada" });
        }

        res.json({ message: "Costalero quitado de la cuadrilla" });
    } catch (err) {
        console.error("Error en deleteAsignacionCuadrilla:", err);
        res.status(500).json({ error: "Error al quitar costalero" });
    }
};

// Faltistas frecuentes (Estadísticas)
const getFaltistasFrecuentes = async (req, res) => {
    const { anio } = req.params;
    try {
        const query = `
            SELECT
                mc.id, mc.nombre, mc.apellidos, mc.telefono,
                ap.paso,
                CAST(ap.posicion AS UNSIGNED) AS trabajadera,
                COUNT(ae.id) AS total_citas,
                SUM(CASE WHEN ae.asistio = 'Asistió' THEN 1 ELSE 0 END) AS asistencias,
                SUM(CASE WHEN ae.asistio = 'Falta Justificada' THEN 1 ELSE 0 END) AS justificadas,
                SUM(CASE WHEN ae.asistio = 'Falta Injustificada' THEN 1 ELSE 0 END) AS injustificadas
            FROM asignacion_pasos ap
            JOIN maestro_costaleros mc ON ap.costalero_id = mc.id
            LEFT JOIN eventos_cuadrilla e ON e.anio = ? AND LOWER(TRIM(e.paso)) = LOWER(TRIM(ap.paso))
            LEFT JOIN asistencia_ensayos ae ON ae.evento_id = e.id AND ae.costalero_id = mc.id
            WHERE ap.anio = ?
            GROUP BY mc.id, ap.paso, ap.posicion
            ORDER BY ap.paso ASC, trabajadera ASC
        `;
        const [rows] = await db.query(query, [anio, anio]);
        res.json(rows);
    } catch (err) {
        // Si la tabla eventos_cuadrilla no existe aún, devolvemos un array vacío en lugar de romper el sistema
        console.error("Error en getFaltistasFrecuentes:", err);
        res.json([]); 
    }
};

module.exports = {
    getAllCostaleros,
    getCuadrillaByAnioPaso,
    createCostalero,
    createAsignacionCuadrilla,
    deleteAsignacionCuadrilla,
    getFaltistasFrecuentes
};
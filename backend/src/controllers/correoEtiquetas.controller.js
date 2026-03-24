const db = require("../config/db");

const getEtiquetasCorreo = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT id, nombre, creado_en
             FROM correo_etiquetas
             ORDER BY nombre ASC`
        );
        res.json(result.rows || []);
    } catch (err) {
        console.error("Error en getEtiquetasCorreo:", err);
        res.status(500).json({ error: "Error al obtener etiquetas" });
    }
};

const createEtiquetaCorreo = async (req, res) => {
    const { nombre } = req.body;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    try {
        const result = await db.query(
            `INSERT INTO correo_etiquetas (nombre)
             VALUES ($1)
             ON CONFLICT (nombre) DO UPDATE SET nombre = EXCLUDED.nombre
             RETURNING *`,
            [nombre.trim()]
        );

        res.status(201).json({
            message: "Etiqueta creada correctamente",
            etiqueta: result.rows[0]
        });
    } catch (err) {
        console.error("Error en createEtiquetaCorreo:", err);
        res.status(500).json({ error: "Error al crear etiqueta" });
    }
};

module.exports = {
    getEtiquetasCorreo,
    createEtiquetaCorreo
};
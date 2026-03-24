const db = require("../config/db");

const getActas = async (req, res) => {
    const {
        fecha,
        titulo,
        numero_acta,
        tipo_reunion,
        estado,
        redactor,
        orden_dia
    } = req.query;

    try {
        let query = `
            SELECT
                id,
                numero_acta,
                titulo,
                to_char(fecha, 'YYYY-MM-DD') AS fecha,
                tipo_reunion,
                orden_dia,
                contenido,
                acuerdos,
                tareas,
                observaciones,
                estado,
                redactor,
                creado_en,
                actualizado_en
            FROM actas_junta
            WHERE 1=1
        `;

        const params = [];

        if (fecha) {
            params.push(fecha);
            query += ` AND fecha = $${params.length}`;
        }

        if (titulo) {
            params.push(`%${titulo}%`);
            query += ` AND titulo ILIKE $${params.length}`;
        }

        if (numero_acta) {
            params.push(`%${numero_acta}%`);
            query += ` AND CAST(numero_acta AS TEXT) ILIKE $${params.length}`;
        }

        if (tipo_reunion) {
            params.push(`%${tipo_reunion}%`);
            query += ` AND tipo_reunion ILIKE $${params.length}`;
        }

        if (estado) {
            params.push(`%${estado}%`);
            query += ` AND estado ILIKE $${params.length}`;
        }

        if (redactor) {
            params.push(`%${redactor}%`);
            query += ` AND redactor ILIKE $${params.length}`;
        }

        if (orden_dia) {
            params.push(`%${orden_dia}%`);
            query += ` AND orden_dia ILIKE $${params.length}`;
        }

        query += ` ORDER BY fecha DESC, id DESC`;

        const result = await db.query(query);
        res.json(result.rows || []);
    } catch (err) {
        console.error("Error en getActas:", err);
        res.status(500).json({ error: "Error al obtener actas" });
    }
};

const getActaById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `
            SELECT
                id,
                numero_acta,
                titulo,
                to_char(fecha, 'YYYY-MM-DD') AS fecha,
                tipo_reunion,
                orden_dia,
                contenido,
                acuerdos,
                tareas,
                observaciones,
                estado,
                redactor,
                creado_en,
                actualizado_en
            FROM actas_junta
            WHERE id = $1
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Acta no encontrada" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error("Error en getActaById:", err);
        res.status(500).json({ error: "Error al obtener el acta" });
    }
};

const createActa = async (req, res) => {
    const {
        numero_acta,
        titulo,
        fecha,
        tipo_reunion,
        orden_dia,
        contenido,
        acuerdos,
        tareas,
        observaciones,
        estado,
        redactor
    } = req.body;

    if (!titulo || !fecha || !tipo_reunion) {
        return res.status(400).json({
            error: "Los campos titulo, fecha y tipo_reunion son obligatorios"
        });
    }

    try {
        const result = await db.query(
            `
            INSERT INTO actas_junta
            (
                numero_acta,
                titulo,
                fecha,
                tipo_reunion,
                orden_dia,
                contenido,
                acuerdos,
                tareas,
                observaciones,
                estado,
                redactor
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            RETURNING *
            `,
            [
                numero_acta || null,
                titulo,
                fecha,
                tipo_reunion,
                orden_dia || null,
                contenido || null,
                acuerdos || null,
                tareas || null,
                observaciones || null,
                estado || "Borrador",
                redactor || null
            ]
        );

        res.status(201).json({
            message: "Acta creada correctamente",
            acta: result.rows[0]
        });
    } catch (err) {
        console.error("Error en createActa:", err);
        res.status(500).json({ error: "Error al crear acta" });
    }
};

const updateActa = async (req, res) => {
    const { id } = req.params;
    const {
        numero_acta,
        titulo,
        fecha,
        tipo_reunion,
        orden_dia,
        contenido,
        acuerdos,
        tareas,
        observaciones,
        estado,
        redactor
    } = req.body;

    if (!titulo || !fecha || !tipo_reunion) {
        return res.status(400).json({
            error: "Los campos titulo, fecha y tipo_reunion son obligatorios"
        });
    }

    try {
        const result = await db.query(
            `
            UPDATE actas_junta
            SET
                numero_acta = $1,
                titulo = $2,
                fecha = $3,
                tipo_reunion = $4,
                orden_dia = $5,
                contenido = $6,
                acuerdos = $7,
                tareas = $8,
                observaciones = $9,
                estado = $10,
                redactor = $11,
                actualizado_en = CURRENT_TIMESTAMP
            WHERE id = $12
            RETURNING *
            `,
            [
                numero_acta || null,
                titulo,
                fecha,
                tipo_reunion,
                orden_dia || null,
                contenido || null,
                acuerdos || null,
                tareas || null,
                observaciones || null,
                estado || "Borrador",
                redactor || null,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Acta no encontrada" });
        }

        res.json({
            message: "Acta actualizada correctamente",
            acta: result.rows[0]
        });
    } catch (err) {
        console.error("Error en updateActa:", err);
        res.status(500).json({ error: "Error al actualizar acta" });
    }
};

const deleteActa = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `DELETE FROM actas_junta WHERE id = $1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Acta no encontrada" });
        }

        res.json({
            message: "Acta eliminada correctamente",
            acta: result.rows[0]
        });
    } catch (err) {
        console.error("Error en deleteActa:", err);
        res.status(500).json({ error: "Error al eliminar acta" });
    }
};

module.exports = {
    getActas,
    getActaById,
    createActa,
    updateActa,
    deleteActa
};
const db = require('../config/db');

// Obtener estado de pagos por año para la gestión anual
const getEstadoPagosByAnio = async (req, res) => {
    const { anio } = req.params;

    try {
        const result = await db.query(
            `
            SELECT 
                h.id,
                h.numero_hermano,
                h.nombre,
                h.apellidos,
                h.dni,
                CASE 
                    WHEN p.id IS NOT NULL AND p.estado = 'Pagado' THEN true
                    ELSE false
                END AS pagado
            FROM hermanos h
            LEFT JOIN pagos p
                ON p.hermano_id = h.id
               AND p.anio = $1
            ORDER BY h.numero_hermano ASC
            `,
            [anio]
        );

        res.json(Array.isArray(result.rows) ? result.rows : []);
    } catch (err) {
        console.error("Error REAL en getEstadoPagosByAnio:", err);
        res.status(500).json({
            error: "Error al obtener estado de pagos",
            detalle: err.message
        });
    }
};

// Alternar pago anual
const togglePago = async (req, res) => {
    const { hermano_id, anio } = req.body;

    if (!hermano_id || !anio) {
        return res.status(400).json({
            error: "hermano_id y anio son obligatorios"
        });
    }

    try {
        const pagoExistente = await db.query(
            `
            SELECT *
            FROM pagos
            WHERE hermano_id = $1
              AND anio = $2
            LIMIT 1
            `,
            [hermano_id, anio]
        );

        if (pagoExistente.rows.length === 0) {
            const nuevoPago = await db.query(
                `
                INSERT INTO pagos (hermano_id, concepto, importe, fecha, estado, anio)
                VALUES ($1, $2, $3, CURRENT_DATE, $4, $5)
                RETURNING *
                `,
                [hermano_id, 'Cuota Anual', 0, 'Pagado', anio]
            );

            return res.status(200).json({
                message: "Pago registrado correctamente",
                pago: nuevoPago.rows[0],
                pagado: true
            });
        }

        const pago = pagoExistente.rows[0];
        const nuevoEstado = pago.estado === 'Pagado' ? 'Pendiente' : 'Pagado';

        const actualizado = await db.query(
            `
            UPDATE pagos
            SET estado = $1,
                fecha = CURRENT_DATE,
                concepto = COALESCE(concepto, 'Cuota Anual'),
                importe = COALESCE(importe, 0)
            WHERE id = $2
            RETURNING *
            `,
            [nuevoEstado, pago.id]
        );

        return res.status(200).json({
            message: "Estado del pago actualizado",
            pago: actualizado.rows[0],
            pagado: nuevoEstado === 'Pagado'
        });
    } catch (err) {
        console.error("Error REAL en togglePago:", err);
        return res.status(500).json({
            error: "Error al cambiar estado del pago",
            detalle: err.message
        });
    }
};
// Obtener todos los pagos de un año
const getPagosByAnio = async (req, res) => {
    const { anio } = req.params;

    if (!anio) {
        return res.status(400).json({
            error: "El parámetro anio es obligatorio"
        });
    }

    try {
        const query = `
            SELECT 
                p.id,
                p.hermano_id,
                h.nombre,
                h.apellidos,
                h.numero_hermano,
                p.importe,
                to_char(p.fecha, 'YYYY-MM-DD') as fecha,
                p.estado,
                p.anio
            FROM pagos p
            JOIN hermanos h ON p.hermano_id = h.id
            WHERE p.anio = $1
            ORDER BY p.fecha DESC
        `;

        const result = await db.query(query, [anio]);
        res.json(result.rows || []);
    } catch (err) {
        console.error("Error en getPagosByAnio:", err);
        res.status(500).json({ error: "Error al obtener pagos", detalle: err.message });
    }
};

// Obtener pagos de un hermano
const getPagosByHermano = async (req, res) => {
    const { hermano_id } = req.params;

    if (!hermano_id) {
        return res.status(400).json({
            error: "El parámetro hermano_id es obligatorio"
        });
    }

    try {
        const result = await db.query(
            `
            SELECT *
            FROM pagos
            WHERE hermano_id = $1
            ORDER BY fecha DESC
            `,
            [hermano_id]
        );

        res.json(result.rows || []);
    } catch (err) {
        console.error("Error en getPagosByHermano:", err);
        res.status(500).json({ error: "Error al obtener pagos del hermano", detalle: err.message });
    }
};

// Crear nuevo pago
const createPago = async (req, res) => {
    const { hermano_id, importe, fecha, estado, anio } = req.body;

    if (!hermano_id || importe === undefined || importe === null || !anio) {
        return res.status(400).json({
            error: "hermano_id, importe y anio son obligatorios"
        });
    }

    try {
        const result = await db.query(
            `
            INSERT INTO pagos (hermano_id, importe, fecha, estado, anio)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
            `,
            [
                hermano_id,
                importe,
                fecha || new Date(),
                estado || 'Pendiente',
                anio
            ]
        );

        res.status(201).json({
            message: "Pago registrado correctamente",
            pago: result.rows[0]
        });
    } catch (err) {
        console.error("Error en createPago:", err);
        res.status(500).json({ error: "Error al registrar el pago", detalle: err.message });
    }
};

// Actualizar estado de pago
const updateEstadoPago = async (req, res) => {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).json({
            error: "El campo estado es obligatorio"
        });
    }

    try {
        const result = await db.query(
            `
            UPDATE pagos
            SET estado = $1
            WHERE id = $2
            RETURNING *
            `,
            [estado, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Pago no encontrado" });
        }

        res.json({
            message: "Estado del pago actualizado",
            pago: result.rows[0]
        });
    } catch (err) {
        console.error("Error en updateEstadoPago:", err);
        res.status(500).json({ error: "Error al actualizar pago", detalle: err.message });
    }
};

// Eliminar pago
const deletePago = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            "DELETE FROM pagos WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: "Pago no encontrado"
            });
        }

        res.json({
            message: "Pago eliminado",
            pago: result.rows[0]
        });
    } catch (err) {
        console.error("Error en deletePago:", err);
        res.status(500).json({ error: "Error al eliminar el pago", detalle: err.message });
    }
};

module.exports = {
    getEstadoPagosByAnio,
    togglePago,
    getPagosByAnio,
    getPagosByHermano,
    createPago,
    updateEstadoPago,
    deletePago
};
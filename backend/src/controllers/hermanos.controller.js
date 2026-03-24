const db = require('../config/db');

// Listar hermanos
const getHermanos = async (req, res) => {
    try {
        // En MySQL, el resultado es un array donde el primer elemento son las filas [rows]
        const [rows] = await db.query(
            "SELECT * FROM hermanos ORDER BY numero_hermano ASC"
        );
        res.json(rows);
    } catch (err) {
        console.error("Error al obtener hermanos:", err);
        res.status(500).json({ error: "Error al obtener hermanos" });
    }
};

// Crear hermano
const createHermano = async (req, res) => {
    const {
        nombre, apellidos, dni, telefono, numero_hermano,
        fecha_nacimiento, direccion, email, fecha_alta,
        estado, observaciones, metodo_pago, iban, titular_cuenta
    } = req.body;

    const fechaNacimientoFinal = fecha_nacimiento && String(fecha_nacimiento).trim() !== '' ? fecha_nacimiento : null;
    const fechaAltaFinal = fecha_alta && String(fecha_alta).trim() !== '' ? fecha_alta : null;

    try {
        const [result] = await db.query(
            `INSERT INTO hermanos 
            (nombre, apellidos, dni, telefono, numero_hermano, fecha_nacimiento, direccion, email, fecha_alta, estado, observaciones, metodo_pago, iban, titular_cuenta) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                nombre, apellidos, dni || null, telefono || null, numero_hermano,
                fechaNacimientoFinal, direccion || null, email || null, fechaAltaFinal,
                estado || 'Activo', observaciones || null, metodo_pago || 'Efectivo',
                iban || null, titular_cuenta || null
            ]
        );

        res.status(201).json({
            message: "Hermano creado correctamente",
            id: result.insertId
        });
    } catch (err) {
        console.error("Error al crear hermano:", err);
        res.status(500).json({ error: err.message });
    }
};

// Editar hermano
const updateHermano = async (req, res) => {
    const { id } = req.params;
    const {
        nombre, apellidos, dni, telefono, numero_hermano,
        fecha_nacimiento, direccion, email, fecha_alta,
        estado, observaciones, metodo_pago, iban, titular_cuenta
    } = req.body;

    const fechaNacimientoFinal = fecha_nacimiento && String(fecha_nacimiento).trim() !== '' ? fecha_nacimiento : null;
    const fechaAltaFinal = fecha_alta && String(fecha_alta).trim() !== '' ? fecha_alta : null;

    try {
        const [result] = await db.query(
            `UPDATE hermanos SET 
                nombre = ?, apellidos = ?, dni = ?, telefono = ?, numero_hermano = ?, 
                fecha_nacimiento = ?, direccion = ?, email = ?, fecha_alta = ?, 
                estado = ?, observaciones = ?, metodo_pago = ?, iban = ?, titular_cuenta = ? 
            WHERE id = ?`,
            [
                nombre, apellidos, dni || null, telefono || null, numero_hermano,
                fechaNacimientoFinal, direccion || null, email || null, fechaAltaFinal,
                estado || 'Activo', observaciones || null, metodo_pago || 'Efectivo',
                iban || null, titular_cuenta || null, id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Hermano no encontrado" });
        }

        res.json({ message: "Hermano actualizado correctamente" });
    } catch (err) {
        console.error("Error al actualizar hermano:", err);
        res.status(500).json({ error: err.message });
    }
};

// Eliminar hermano
const deleteHermano = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query("DELETE FROM hermanos WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Hermano no encontrado" });
        }

        res.json({ message: "Hermano eliminado" });
    } catch (err) {
        console.error("Error al eliminar hermano:", err);
        res.status(500).json({ error: err.message });
    }
};

// Obtener hermano por ID
const getHermanoById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query("SELECT * FROM hermanos WHERE id = ?", [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Hermano no encontrado" });
        }

        res.json(rows[0]);
    } catch (err) {
        console.error("Error en getHermanoById:", err);
        res.status(500).json({ error: "Error al obtener el hermano" });
    }
};

module.exports = {
    getHermanos,
    getHermanoById,
    createHermano,
    updateHermano,
    deleteHermano
};
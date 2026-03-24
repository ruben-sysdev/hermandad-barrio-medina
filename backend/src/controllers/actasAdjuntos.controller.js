const db = require("../config/db");
const fs = require("fs");
const path = require("path");

// Subir PDFs al crear o editar un acta
const subirAdjuntosActa = async (req, res) => {
    const { id } = req.params;
    const { subido_por } = req.body;

    try {
        const actaExiste = await db.query(
            "SELECT id FROM actas_junta WHERE id = $1",
            [id]
        );

        if (actaExiste.rows.length === 0) {
            return res.status(404).json({ error: "Acta no encontrada" });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: "No se han subido archivos PDF" });
        }

        const insertados = [];

        for (const file of req.files) {
            const result = await db.query(
                `
                INSERT INTO actas_adjuntos
                (
                    acta_id,
                    nombre_original,
                    nombre_archivo,
                    ruta_archivo,
                    tipo_mime,
                    tamano_bytes,
                    subido_por
                )
                VALUES ($1,$2,$3,$4,$5,$6,$7)
                RETURNING *
                `,
                [
                    id,
                    file.originalname,
                    file.filename,
                    file.path,
                    file.mimetype,
                    file.size,
                    subido_por || null
                ]
            );

            insertados.push(result.rows[0]);
        }

        res.status(201).json({
            message: "PDFs subidos correctamente",
            archivos: insertados
        });
    } catch (err) {
        console.error("Error al subir PDFs:", err);
        res.status(500).json({ error: "Error al subir PDFs" });
    }
};

// Listar PDFs de un acta
const listarAdjuntosActa = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `
            SELECT
                id,
                acta_id,
                nombre_original,
                nombre_archivo,
                tipo_mime,
                tamano_bytes,
                es_oficial,
                subido_por,
                fecha_subida
            FROM actas_adjuntos
            WHERE acta_id = $1
            ORDER BY es_oficial DESC, fecha_subida DESC
            `,
            [id]
        );

        res.json(result.rows || []);
    } catch (err) {
        console.error("Error listando adjuntos:", err);
        res.status(500).json({ error: "Error al listar adjuntos" });
    }
};

// Ver PDF en navegador
const verAdjuntoPdf = async (req, res) => {
    const { adjuntoId } = req.params;

    try {
        const result = await db.query(
            "SELECT * FROM actas_adjuntos WHERE id = $1",
            [adjuntoId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "PDF no encontrado" });
        }

        const archivo = result.rows[0];

        if (!fs.existsSync(archivo.ruta_archivo)) {
            return res.status(404).json({ error: "Archivo no existe en disco" });
        }

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="${archivo.nombre_original}"`);
        res.sendFile(path.resolve(archivo.ruta_archivo));
    } catch (err) {
        console.error("Error al visualizar PDF:", err);
        res.status(500).json({ error: "Error al visualizar PDF" });
    }
};

// Descargar PDF
const descargarAdjuntoPdf = async (req, res) => {
    const { adjuntoId } = req.params;

    try {
        const result = await db.query(
            "SELECT * FROM actas_adjuntos WHERE id = $1",
            [adjuntoId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "PDF no encontrado" });
        }

        const archivo = result.rows[0];

        if (!fs.existsSync(archivo.ruta_archivo)) {
            return res.status(404).json({ error: "Archivo no existe en disco" });
        }

        res.download(path.resolve(archivo.ruta_archivo), archivo.nombre_original);
    } catch (err) {
        console.error("Error al descargar PDF:", err);
        res.status(500).json({ error: "Error al descargar PDF" });
    }
};

// Eliminar PDF
const eliminarAdjuntoPdf = async (req, res) => {
    const { adjuntoId } = req.params;

    try {
        const result = await db.query(
            "DELETE FROM actas_adjuntos WHERE id = $1 RETURNING *",
            [adjuntoId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "PDF no encontrado" });
        }

        const archivo = result.rows[0];

        if (archivo.ruta_archivo && fs.existsSync(archivo.ruta_archivo)) {
            fs.unlinkSync(archivo.ruta_archivo);
        }

        res.json({
            message: "PDF eliminado correctamente",
            archivo
        });
    } catch (err) {
        console.error("Error al eliminar PDF:", err);
        res.status(500).json({ error: "Error al eliminar PDF" });
    }
};

// Marcar como acta oficial aprobada
const marcarPdfOficial = async (req, res) => {
    const { adjuntoId } = req.params;

    try {
        const actual = await db.query(
            "SELECT * FROM actas_adjuntos WHERE id = $1",
            [adjuntoId]
        );

        if (actual.rows.length === 0) {
            return res.status(404).json({ error: "PDF no encontrado" });
        }

        const actaId = actual.rows[0].acta_id;

        await db.query(
            "UPDATE actas_adjuntos SET es_oficial = FALSE WHERE acta_id = $1",
            [actaId]
        );

        const result = await db.query(
            "UPDATE actas_adjuntos SET es_oficial = TRUE WHERE id = $1 RETURNING *",
            [adjuntoId]
        );

        res.json({
            message: "PDF marcado como acta oficial aprobada",
            archivo: result.rows[0]
        });
    } catch (err) {
        console.error("Error marcando PDF oficial:", err);
        res.status(500).json({ error: "Error al marcar PDF oficial" });
    }
};

module.exports = {
    subirAdjuntosActa,
    listarAdjuntosActa,
    verAdjuntoPdf,
    descargarAdjuntoPdf,
    eliminarAdjuntoPdf,
    marcarPdfOficial
};
const db = require("../config/db");
const { enviarCorreoGmail } = require("../services/gmailSender.service");
const { listarMensajesDetallados, leerMensaje } = require("../services/gmailReader.service");

const getCorreos = async (req, res) => {
    const { titulo, asunto, destinatario, fecha, estado, etiqueta } = req.query;

    try {
        let query = `
            SELECT
                c.id,
                c.titulo,
                c.destinatario,
                c.asunto,
                c.mensaje,
                c.estado,
                c.gmail_message_id,
                c.gmail_thread_id,
                to_char(c.fecha_envio, 'YYYY-MM-DD HH24:MI') AS fecha_envio,
                COALESCE(
                    json_agg(
                        DISTINCT jsonb_build_object(
                            'id', e.id,
                            'nombre', e.nombre
                        )
                    ) FILTER (WHERE e.id IS NOT NULL),
                    '[]'
                ) AS etiquetas
            FROM correos c
            LEFT JOIN correo_etiqueta_rel cer ON cer.correo_id = c.id
            LEFT JOIN correo_etiquetas e ON e.id = cer.etiqueta_id
            WHERE 1=1
        `;

        const params = [];

        if (titulo) {
            params.push(`%${titulo}%`);
            query += ` AND c.titulo ILIKE $${params.length}`;
        }

        if (asunto) {
            params.push(`%${asunto}%`);
            query += ` AND c.asunto ILIKE $${params.length}`;
        }

        if (destinatario) {
            params.push(`%${destinatario}%`);
            query += ` AND c.destinatario ILIKE $${params.length}`;
        }

        if (fecha) {
            params.push(fecha);
            query += ` AND DATE(c.fecha_envio) = $${params.length}`;
        }

        if (estado) {
            params.push(estado);
            query += ` AND c.estado = $${params.length}`;
        }

        if (etiqueta) {
            params.push(`%${etiqueta}%`);
            query += ` AND EXISTS (
                SELECT 1
                FROM correo_etiqueta_rel cer2
                JOIN correo_etiquetas e2 ON e2.id = cer2.etiqueta_id
                WHERE cer2.correo_id = c.id
                  AND e2.nombre ILIKE $${params.length}
            )`;
        }

        query += `
            GROUP BY c.id
            ORDER BY c.creado_en DESC
        `;

        const result = await db.query(query, params);
        res.json(result.rows || []);
    } catch (err) {
        console.error("Error en getCorreos:", err);
        res.status(500).json({ error: "Error al obtener correos" });
    }
};

const getCorreoById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `
            SELECT
                c.id,
                c.titulo,
                c.destinatario,
                c.asunto,
                c.mensaje,
                c.estado,
                c.gmail_message_id,
                c.gmail_thread_id,
                to_char(c.fecha_envio, 'YYYY-MM-DD HH24:MI') AS fecha_envio,
                COALESCE(
                    json_agg(
                        DISTINCT jsonb_build_object(
                            'id', e.id,
                            'nombre', e.nombre
                        )
                    ) FILTER (WHERE e.id IS NOT NULL),
                    '[]'
                ) AS etiquetas
            FROM correos c
            LEFT JOIN correo_etiqueta_rel cer ON cer.correo_id = c.id
            LEFT JOIN correo_etiquetas e ON e.id = cer.etiqueta_id
            WHERE c.id = $1
            GROUP BY c.id
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Correo no encontrado" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error("Error en getCorreoById:", err);
        res.status(500).json({ error: "Error al obtener correo" });
    }
};

const createCorreo = async (req, res) => {
    const { titulo, destinatario, asunto, mensaje, etiquetas = [] } = req.body;

    if (!titulo || !asunto || !mensaje) {
        return res.status(400).json({
            error: "titulo, asunto y mensaje son obligatorios"
        });
    }

    const client = await db.connect();

    try {
        await client.query("BEGIN");

        const envio = await enviarCorreoGmail({
            para: destinatario,
            asunto,
            texto: mensaje
        });

        const insertCorreo = await client.query(
            `
            INSERT INTO correos
            (
                titulo,
                destinatario,
                asunto,
                mensaje,
                estado,
                gmail_message_id,
                fecha_envio
            )
            VALUES ($1,$2,$3,$4,$5,$6,CURRENT_TIMESTAMP)
            RETURNING *
            `,
            [
                titulo,
                destinatario || null,
                asunto,
                mensaje,
                "enviado",
                envio.messageId || null
            ]
        );

        const correo = insertCorreo.rows[0];

        for (const nombreEtiqueta of etiquetas) {
            const etiquetaRes = await client.query(
                `
                INSERT INTO correo_etiquetas (nombre)
                VALUES ($1)
                ON CONFLICT (nombre) DO UPDATE SET nombre = EXCLUDED.nombre
                RETURNING id
                `,
                [nombreEtiqueta.trim()]
            );

            const etiquetaId = etiquetaRes.rows[0].id;

            await client.query(
                `
                INSERT INTO correo_etiqueta_rel (correo_id, etiqueta_id)
                VALUES ($1, $2)
                ON CONFLICT DO NOTHING
                `,
                [correo.id, etiquetaId]
            );
        }

        await client.query("COMMIT");

        res.status(201).json({
            message: "Correo enviado y guardado correctamente",
            correo
        });
    } catch (err) {
        await client.query("ROLLBACK");
        console.error("Error en createCorreo:", err);
        res.status(500).json({ error: "Error al crear o enviar correo" });
    } finally {
        client.release();
    }
};

const deleteCorreo = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `DELETE FROM correos WHERE id = $1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Correo no encontrado" });
        }

        res.json({
            message: "Correo eliminado correctamente",
            correo: result.rows[0]
        });
    } catch (err) {
        console.error("Error en deleteCorreo:", err);
        res.status(500).json({ error: "Error al eliminar correo" });
    }
};

const getGmailInbox = async (req, res) => {
    const { q, maxResults, labelIds } = req.query;

    try {
        const mensajes = await listarMensajesDetallados({
            q: q || "",
            maxResults: Number(maxResults) || 10,
            labelIds: labelIds ? labelIds.split(",") : []
        });

        res.json(mensajes);
    } catch (err) {
        console.error("Error en getGmailInbox:", err);
        res.status(500).json({ error: "Error al leer Gmail" });
    }
};

const getGmailMessageById = async (req, res) => {
    const { messageId } = req.params;

    try {
        const mensaje = await leerMensaje(messageId);
        res.json(mensaje);
    } catch (err) {
        console.error("Error en getGmailMessageById:", err);
        res.status(500).json({ error: "Error al leer mensaje de Gmail" });
    }
};

module.exports = {
    getCorreos,
    getCorreoById,
    createCorreo,
    deleteCorreo,
    getGmailInbox,
    getGmailMessageById
};
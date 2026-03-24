const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/dashboard", async (req, res) => {
    try {
        // Ejecutamos todas las consultas en paralelo para máxima velocidad
        const [
            [resHermanos],
            [resTunicas],
            [resCajasLibres],
            [resCajasOcupadas],
            [resPagos],
            [resEventos]
        ] = await Promise.all([
            db.query("SELECT COUNT(*) as total FROM hermanos"),
            db.query("SELECT COUNT(*) as total FROM tunicas WHERE estado = 'Prestada'"),
            db.query("SELECT COUNT(*) as total FROM inventario WHERE estado = 'Disponible'"),
            db.query("SELECT COUNT(*) as total FROM inventario WHERE estado = 'Ocupada'"),
            db.query("SELECT COUNT(*) as total FROM pagos WHERE estado = 'Pendiente'"),
            db.query("SELECT COUNT(*) as total FROM agenda_hermandad WHERE WEEK(fecha) = WEEK(CURDATE())")
        ]);

        res.json({
            totalHermanos: resHermanos[0]?.total || 0,
            tunicasPrestadas: resTunicas[0]?.total || 0,
            cajasDisponibles: resCajasLibres[0]?.total || 0,
            cajasOcupadas: resCajasOcupadas[0]?.total || 0,
            pagosPendientes: resPagos[0]?.total || 0,
            eventosSemana: resEventos[0]?.total || 0
        });

    } catch (error) {
        console.error("Error en Dashboard Stats:", error);
        // Si una tabla no existe, enviamos 0s para que la app no se rompa
        res.json({
            totalHermanos: 0,
            tunicasPrestadas: 0,
            cajasDisponibles: 0,
            cajasOcupadas: 0,
            pagosPendientes: 0,
            eventosSemana: 0,
            error: "Algunas tablas no existen todavía"
        });
    }
});

module.exports = router;
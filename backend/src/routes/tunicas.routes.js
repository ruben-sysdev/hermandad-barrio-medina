const express = require("express");
const router = express.Router();
const tunicasController = require("../controllers/tunicas.controller");

// IMPORTANTE: Verifica que tunicasController tenga estas funciones
router.get("/", tunicasController.getTunicas);
router.get("/:id", tunicasController.getTunicaById);
router.post("/", tunicasController.createTunica);
router.put("/:id", tunicasController.updateTunica);
router.delete("/:id", tunicasController.deleteTunica);

module.exports = router;
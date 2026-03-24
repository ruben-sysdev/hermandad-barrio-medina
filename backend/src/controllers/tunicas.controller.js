const db = require("../config/db");

const getTunicas = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM tunicas");
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// Define las demás (aunque sean vacías por ahora para que no den error)
const getTunicaById = async (req, res) => { res.json({ msg: "id" }); };
const createTunica = async (req, res) => { res.json({ msg: "create" }); };
const updateTunica = async (req, res) => { res.json({ msg: "update" }); };
const deleteTunica = async (req, res) => { res.json({ msg: "delete" }); };

module.exports = { 
    getTunicas, 
    getTunicaById, 
    createTunica, 
    updateTunica, 
    deleteTunica 
};
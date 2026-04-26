const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Conectar SQLite
const db = new sqlite3.Database("./biblioteca.db", (err) => {
    if (err) {
        console.error("Error al conectar:", err.message);
    } else {
        console.log("Conectado a SQLite");
    }
});

// Crear tabla
db.run(`
CREATE TABLE IF NOT EXISTS libros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT,
    autor TEXT
)
`);

// 🔥 GUARDAR LIBRO
app.post("/api/libros", (req, res) => {
    const { titulo, autor } = req.body;

    db.run(
        "INSERT INTO libros (titulo, autor) VALUES (?, ?)",
        [titulo, autor],
        function (err) {
            if (err) return res.status(500).json(err.message);
            res.json({ id: this.lastID, titulo, autor });
        }
    );
});

// 🔥 OBTENER LIBROS
app.get("/api/libros", (req, res) => {
    db.all("SELECT * FROM libros", [], (err, rows) => {
        if (err) return res.status(500).json(err.message);
        res.json(rows);
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});
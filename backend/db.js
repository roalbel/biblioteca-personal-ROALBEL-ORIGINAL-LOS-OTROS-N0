const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./biblioteca.db", (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Conectado a SQLite");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS libros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT,
    autor TEXT
)
`);

module.exports = db;
const mongoose = require("mongoose");

const LibroSchema = new mongoose.Schema({
    titulo: String,
    autor: String,
    estado: String,
    calificacion: Number,
    comentario: String
});

module.exports = mongoose.model("Libro", LibroSchema);
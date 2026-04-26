const express = require("express");
const router = express.Router();
const Libro = require("../models/Libro");

// Obtener todos
router.get("/", async (req, res) => {
    const libros = await Libro.find();
    res.json(libros);
});

// Crear
router.post("/", async (req, res) => {
    const nuevo = new Libro(req.body);
    await nuevo.save();
    res.json(nuevo);
});

// Eliminar
router.delete("/:id", async (req, res) => {
    await Libro.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Eliminado" });
});

module.exports = router;
const express = require("express");
const router = express.Router();
const tareas = require("./data");

// GET - Obtener todas las tareas
router.get("/tareas", (req, res) => {
  res.json(tareas);
});

// POST - Crear una nueva tarea
router.post("/tareas", (req, res) => {
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: req.body.titulo,
    descripcion: req.body.descripcion,
    completada: req.body.completada || false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// PUT - Actualizar una tarea
router.put("/tareas/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      mensaje: "Tarea no encontrada"
    });
  }

  tarea.titulo = req.body.titulo;
  tarea.descripcion = req.body.descripcion;
  tarea.completada = req.body.completada;

  res.json(tarea);
});

// DELETE - Eliminar una tarea
router.delete("/tareas/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const indice = tareas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Tarea no encontrada"
    });
  }

  tareas.splice(indice, 1);

  res.json({
    mensaje: "Tarea eliminada correctamente"
  });
});

module.exports = router;
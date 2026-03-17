import { Router } from "express";

const router = Router();

// Datos quemados
const lista = [
  {
    id: 1,
    tarea: "Levantarse",
  },
];

// GET
router.get("/", (req, res) => {
  console.log("Elementos en lista:", lista.length);
  res.json(lista);
});

// POST
router.post("/tarea", (req, res) => {
  const { tarea } = req.body;

  const nuevaTarea = {
    id: lista.length + 1,
    tarea: tarea,
  };

  lista.push(nuevaTarea);

  res.status(201).json(nuevaTarea);
});

// DELETE
router.delete("/tarea/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const indice = lista.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  lista.splice(indice, 1);
  res.json({ mensaje: "Tarea Eliminada" });
});

export default router;
